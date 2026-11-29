# RVM matting -> cleaned RGBA stream to stdout (raw rgba, 720x1280). Called by prep.sh.
# Usage: python -I matte_rvm.py <RobustVideoMatting-master dir> <src 1080x1920 mp4> <rvm_resnet50.pth> | ffmpeg -f rawvideo -pix_fmt rgba -s 720x1280 -r 30 -i - ...
import sys, subprocess, numpy as np, torch, cv2
sys.path.insert(0, sys.argv[1])  # RobustVideoMatting-master
from model import MattingNetwork
src, weights = sys.argv[2], sys.argv[3]
W, H, OW, OH = 1080, 1920, 720, 1280
dev = torch.device('mps')
m = MattingNetwork('resnet50').eval().to(dev)
m.load_state_dict(torch.load(weights, map_location='cpu'))
rd = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
out = sys.stdout.buffer
rec = [None] * 4
n = 0
with torch.no_grad():
    while True:
        buf = rd.stdout.read(W * H * 3)
        if len(buf) < W * H * 3: break
        img = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
        t = torch.from_numpy(img).to(dev).permute(2, 0, 1).float().div(255).unsqueeze(0)
        fgr, pha, *rec = m(t, *rec, downsample_ratio=0.4)
        a = pha[0, 0].cpu().numpy()
        a = np.clip((a - 0.12) / 0.76, 0, 1)  # tighten the soft halo, keep hair
        f = (fgr[0].permute(1, 2, 0).cpu().numpy() * 255).clip(0, 255).astype(np.uint8)
        # Drop floating specks: keep only components attached to the main body.
        hard = (a > 0.5).astype(np.uint8)
        k, lab, stats, _ = cv2.connectedComponentsWithStats(hard, 8)
        if k > 2:
            keep = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
            body = cv2.dilate((lab == keep).astype(np.uint8), np.ones((25, 25), np.uint8))
            a = a * body
        a8 = (a * 255).clip(0, 255).astype(np.uint8)
        rgba = np.dstack([f, a8])
        rgba = cv2.resize(rgba, (OW, OH), interpolation=cv2.INTER_AREA)
        out.write(rgba.tobytes())
        n += 1
        if n % 200 == 0: print(n, file=sys.stderr, flush=True)
print('done', n, file=sys.stderr)

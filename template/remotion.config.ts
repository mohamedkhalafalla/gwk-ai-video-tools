import fs from 'fs';
import os from 'os';
import path from 'path';
import {Config} from '@remotion/cli/config';

// على الماك: الـ headless Chrome بيقع (ICU "Check failed") لو المشروع على الـ Desktop.
// لو فيه نسخة في ~/Library/Caches بنستخدمها. install.sh هو اللي بيحطها هناك.
const chrome = path.join(os.homedir(), 'Library/Caches/remotion-chrome/chrome-headless-shell-mac-arm64/chrome-headless-shell');
if (fs.existsSync(chrome)) Config.setBrowserExecutable(chrome);

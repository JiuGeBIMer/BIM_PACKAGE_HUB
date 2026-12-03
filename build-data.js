// AutoCAD + Civil3D data builder
// Run: node build-data.js
// Writes updated data.json

const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

// ── Autodesk base helpers ──────────────────────────────────
const langMap = {
  'english': 'en', 'english_us': 'en', 'english-us': 'en',
  'simplified_chinese': 'zh', 'simplified-chinese': 'zh',
  'traditional_chinese': 'zh-TW', 'traditional-chinese': 'zh-TW',
  'japanese': 'ja', 'korean': 'ko',
  'french': 'fr', 'german': 'de', 'spanish': 'es',
  'italian': 'it', 'polish': 'pl', 'czech': 'cs',
  'hungarian': 'hu', 'russian': 'ru',
  'brazilian_portuguese': 'pt-BR', 'brazilian-portuguese': 'pt-BR',
};
function extractLang(name) {
  const n = name.toLowerCase().replace(/%5F/g, '_');
  for (const [k, v] of Object.entries(langMap)) {
    if (n.includes(k)) return v;
  }
  return 'en';
}

// ── AutoCAD 2015-2027 ──────────────────────────────────────
const cadInstallers = {
  2027: [
    ['ACD_2027_simplified_chinese_win_db_001_002.exe', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2027/ACD/7D80AF85-9A41-3CD8-83CF-1A5A3C67AB47/SFX/ACD%5F2027%5Fsimplified%5Fchinese%5Fwin%5Fdb%5F001%5F002.exe', 'zh'],
    ['ACD_2027_simplified_chinese_win_db_002_002.7z', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2027/ACD/7D80AF85-9A41-3CD8-83CF-1A5A3C67AB47/SFX/ACD%5F2027%5Fsimplified%5Fchinese%5Fwin%5Fdb%5F002%5F002.7z', 'zh'],
    ['ACD_2027_english_us_win_db_001_002.exe', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2027/ACD/8658A469-1448-38DD-8981-8BED78BCCF9D/SFX/ACD%5F2027%5Fenglish%5Fus%5Fwin%5Fdb%5F001%5F002.exe', 'en'],
    ['ACD_2027_english_us_win_db_002_002.7z', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2027/ACD/8658A469-1448-38DD-8981-8BED78BCCF9D/SFX/ACD%5F2027%5Fenglish%5Fus%5Fwin%5Fdb%5F002%5F002.7z', 'en'],
    ['ACD_2027_traditional_chinese_win_db_001_002.exe', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2027/ACD/AACC527A-8AF3-3BE1-9181-F744885F62C7/SFX/ACD%5F2027%5Ftraditional%5Fchinese%5Fwin%5Fdb%5F001%5F002.exe', 'zh-TW'],
    ['ACD_2027_traditional_chinese_win_db_002_002.7z', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2027/ACD/AACC527A-8AF3-3BE1-9181-F744885F62C7/SFX/ACD%5F2027%5Ftraditional%5Fchinese%5Fwin%5Fdb%5F002%5F002.7z', 'zh-TW'],
    ['ACD_2027_japanese_win_db_001_002.exe', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2027/ACD/1EA9F3DF-009E-3D8E-8A23-F637E97D2F78/SFX/ACD%5F2027%5Fjapanese%5Fwin%5Fdb%5F001%5F002.exe', 'ja'],
    ['ACD_2027_japanese_win_db_002_002.7z', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2027/ACD/1EA9F3DF-009E-3D8E-8A23-F637E97D2F78/SFX/ACD%5F2027%5Fjapanese%5Fwin%5Fdb%5F002%5F002.7z', 'ja'],
  ],
  2026: [
    ['ACD_2026_simplified_chinese_win_db_001_002.exe', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2026/ACD/9165B4AF-8BF4-37D6-882D-694B73603AED/SFX/ACD%5F2026%5Fsimplified%5Fchinese%5Fwin%5Fdb%5F001%5F002.exe', 'zh'],
    ['ACD_2026_simplified_chinese_win_db_002_002.7z', 'https://dds.autodesk.com/NetSWDLD/ODIS/prd/2026/ACD/9165B4AF-8BF4-37D6-882D-694B73603AED/SFX/ACD%5F2026%5Fsimplified%5Fchinese%5Fwin%5Fdb%5F002%5F002.7z', 'zh'],
    ['ACD_2026_english_us_win_db_001_002.exe', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2026/ACD/E55B46A2-B58D-3ABE-B345-8368D1AB33AA/SFX/ACD%5F2026%5Fenglish%5Fus%5Fwin%5Fdb%5F001%5F002.exe', 'en'],
    ['ACD_2026_english_us_win_db_002_002.7z', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2026/ACD/E55B46A2-B58D-3ABE-B345-8368D1AB33AA/SFX/ACD%5F2026%5Fenglish%5Fus%5Fwin%5Fdb%5F002%5F002.7z', 'en'],
  ],
  2025: [
    ['AutoCAD_2025_Simplified_Chinese_Win_64bit_db_001_002.exe', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2025/ACD/7B66591E-A260-34D2-B2AD-8FDC4EA76CE8/SFX/AutoCAD%5F2025%5FSimplified%5FChinese%5FWin%5F64bit%5Fdb%5F001%5F002.exe', 'zh'],
    ['AutoCAD_2025_Simplified_Chinese_Win_64bit_db_002_002.7z', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2025/ACD/7B66591E-A260-34D2-B2AD-8FDC4EA76CE8/SFX/AutoCAD%5F2025%5FSimplified%5FChinese%5FWin%5F64bit%5Fdb%5F002%5F002.7z', 'zh'],
    ['AutoCAD_2025_English_Win_64bit_db_001_002.exe', 'https://trial2.autodesk.com/NetSWDLD/ODIS/prd/2025/ACD/99E57530-7CC1-31F4-89E9-24175C7690C2/SFX/AutoCAD%5F2025%5FEnglish%5FWin%5F64bit%5Fdb%5F001%5F002.exe', 'en'],
    ['AutoCAD_2025_English_Win_64bit_db_002_002.7z', 'https://trial2.autodesk.com/NetSWDLD/ODIS/prd/2025/ACD/99E57530-7CC1-31F4-89E9-24175C7690C2/SFX/AutoCAD%5F2025%5FEnglish%5FWin%5F64bit%5Fdb%5F002%5F002.7z', 'en'],
  ],
  2024: [
    ['AutoCAD_2024_Simplified_Chinese_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2024/ACD/C0D3A90A-5925-3283-B826-68A4EAF3698A/SFX/AutoCAD%5F2024%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'zh'],
    ['AutoCAD_2024_Simplified_Chinese_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2024/ACD/C0D3A90A-5925-3283-B826-68A4EAF3698A/SFX/AutoCAD%5F2024%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'zh'],
    ['AutoCAD_2024_English_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2024/ACD/CC46AD7F-5075-3702-B2BF-CFCC5AB8468B/SFX/AutoCAD%5F2024%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'en'],
    ['AutoCAD_2024_English_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2024/ACD/CC46AD7F-5075-3702-B2BF-CFCC5AB8468B/SFX/AutoCAD%5F2024%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'en'],
  ],
  2023: [
    ['AutoCAD_2023_Simplified_Chinese_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2023/ACD/8FB3A471-BAFE-379D-AE7F-9ECF1E74401D/SFX/AutoCAD%5F2023%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'zh'],
    ['AutoCAD_2023_Simplified_Chinese_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2023/ACD/8FB3A471-BAFE-379D-AE7F-9ECF1E74401D/SFX/AutoCAD%5F2023%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'zh'],
    ['AutoCAD_2023_English_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2023/ACD/73A78AE1-E03A-3415-826E-91A699E39B17/SFX/AutoCAD%5F2023%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'en'],
    ['AutoCAD_2023_English_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2023/ACD/73A78AE1-E03A-3415-826E-91A699E39B17/SFX/AutoCAD%5F2023%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'en'],
  ],
  2022: [
    ['AutoCAD_2022_Simplified_Chinese_Win_64bit_dlm.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2022/ACD/7EE008AE-5D6A-3AA3-ACDF-EC695BCCA205/SFX/AutoCAD%5F2022%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm.sfx.exe', 'zh'],
    ['AutoCAD_2022_English_Win_64bit_dlm.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2022/ACD/1E7D4EF7-A28E-3D3E-BA3C-C6FAE4AAB2E0/SFX/AutoCAD%5F2022%5FEnglish%5FWin%5F64bit%5Fdlm.sfx.exe', 'en'],
  ],
  2021: [
    ['AutoCAD_2021_Simplified_Chinese_Win_64bit_dlm.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2021/ACD/9046B381-E756-4D38-A7EF-FAD07F4456E6/SFX/AutoCAD%5F2021%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm.sfx.exe', 'zh'],
    ['AutoCAD_2021_English_Win_64bit_dlm.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2021/ACD/80A03A2D-8FA9-43FD-9B26-1604CAD1D9CF/SFX/AutoCAD%5F2021%5FEnglish%5FWin%5F64bit%5Fdlm.sfx.exe', 'en'],
  ],
  2020: [
    ['AutoCAD_2020_Simplified_Chinese_Win_64bit_dlm.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2020/ACD/D98B88A0-50EC-4B88-9CA3-EA909DD6BC8C/SFX/AutoCAD%5F2020%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm.sfx.exe', 'zh'],
    ['AutoCAD_2020_English_Win_64bit_dlm.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2020/ACD/DD1F773A-1D42-4410-B712-ADFFB842921D/SFX/AutoCAD%5F2020%5FEnglish%5Fwin%5F64bit%5Fdlm.sfx.exe', 'en'],
  ],
  2019: [
    ['AutoCAD_2019_Simplified_Chinese_Win_64bit_dlm.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2019/ACD/19B8BB53-6D2C-4FFF-A2E9-C8BBABC04DC8/SFX/AutoCAD%5F2019%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm.sfx.exe', 'zh'],
    ['AutoCAD_2019_English_Win_64bit_dlm.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2019/ACD/96312660-0124-4F96-A545-0581AD249871/SFX/AutoCAD%5F2019%5FEnglish%5FWin%5F64bit%5Fdlm.sfx.exe', 'en'],
  ],
  2018: [
    ['AutoCAD_2018_Simplified_Chinese_Win_64bit_r1_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NET18SWDLD/2018/ACD/62DF0BD6-3008-4CE2-B89C-221BE76417F8/SFX/AutoCAD%5F2018%5FSimplified%5FChinese%5FWin%5F64bit%5Fr1%5Fdlm%5F001%5F002.sfx.exe', 'zh'],
    ['AutoCAD_2018_Simplified_Chinese_Win_64bit_r1_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NET18SWDLD/2018/ACD/62DF0BD6-3008-4CE2-B89C-221BE76417F8/SFX/AutoCAD%5F2018%5FSimplified%5FChinese%5FWin%5F64bit%5Fr1%5Fdlm%5F002%5F002.sfx.exe', 'zh'],
    ['AutoCAD_2018_English_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NET18SWDLD/2018/ACD/98E220D3-8EEE-49BC-8A77-0FC24FEE271C/SFX/AutoCAD%5F2018%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'en'],
    ['AutoCAD_2018_English_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NET18SWDLD/2018/ACD/98E220D3-8EEE-49BC-8A77-0FC24FEE271C/SFX/AutoCAD%5F2018%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'en'],
  ],
  2017: [
    ['AutoCAD_2017_Simplified_Chinese_Win_64bit_r1_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NET17SWDLD/2017/ACD/AB9A4E92-D7F8-4ED3-B2F7-93DB18332165/SFX/AutoCAD%5F2017%5FSimplified%5FChinese%5FWin%5F64bit%5Fr1%5Fdlm%5F001%5F002.sfx.exe', 'zh'],
    ['AutoCAD_2017_Simplified_Chinese_Win_64bit_r1_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NET17SWDLD/2017/ACD/AB9A4E92-D7F8-4ED3-B2F7-93DB18332165/SFX/AutoCAD%5F2017%5FSimplified%5FChinese%5FWin%5F64bit%5Fr1%5Fdlm%5F002%5F002.sfx.exe', 'zh'],
    ['AutoCAD_2017_English_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NET17SWDLD/2017/ACD/DLM/AutoCAD%5F2017%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'en'],
    ['AutoCAD_2017_English_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NET17SWDLD/2017/ACD/DLM/AutoCAD%5F2017%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'en'],
  ],
  2016: [
    ['AutoCAD_2016_Simplified_Chinese_Win_64bit_dlm.sfx.exe', 'https://dds.autodesk.com/NET16SWDLD/2016/ACD/DLM/AutoCAD%5F2016%5FSimplified%5FChinese%5FWin%5F64bit%5Fdlm.sfx.exe', 'zh'],
    ['AutoCAD_2016_English_Win_64bit_dlm.sfx.exe', 'https://dds.autodesk.com/NET16SWDLD/2016/ACD/DLM/AutoCAD%5F2016%5FEnglish%5FWin%5F64bit%5Fdlm.sfx.exe', 'en'],
  ],
  2015: [
    ['AutoCAD_2015_Simplified_Chinese_Win_64bit_R1_dlm.sfx.exe', 'https://efulfillment.autodesk.com/SWDLDNET4/2015/ACD/DLM/AutoCAD%5F2015%5FSimplified%5FChinese%5FWin%5F64bit%5FR1%5Fdlm.sfx.exe', 'zh'],
    ['AutoCAD_2015_English_Win_64bit_R1_dlm.sfx.exe', 'https://efulfillment.autodesk.com/SWDLDNET4/2015/ACD/DLM/AutoCAD%5F2015%5FEnglish%5FWin%5F64bit%5FR1%5Fdlm.sfx.exe', 'en'],
  ],
};

const cadPatches = {
  2027: [['AutoCAD_2027.1_Update.exe', 'https://up.autodesk.com/prd/2027/ACD/DB48EE8C-BA9A-332A-9F6F-3F6296E95477/AutoCAD%5F2027.1%5FUpdate.exe']],
  2026: [['AutoCAD_2026.1.2_Update.exe', 'https://up.autodesk.com/prd/2026/ACD/4CB8D069-7921-37AB-BA9E-702CFB3F825B/AutoCAD%5F2026.1.2%5FUpdate.exe']],
  2025: [['AutoCAD_2025.1.4_Update.exe', 'https://up.autodesk.com/prd/2025/ACD/BFCE06C1-93A8-3AE1-B38F-74C1FD46FB04/AutoCAD%5F2025.1.4%5FUpdate.exe']],
  2024: [['AutoCAD_2024.1.9_Update.exe', 'https://up.autodesk.com/prd/2024/ACD/C38EA687-F322-39E7-BD59-6B7F08425895/AutoCAD%5F2024.1.9%5FUpdate.exe']],
  2023: [['AutoCAD_2023.1.8_Update.exe', 'https://up.autodesk.com/prd/2023/ACD/0CC709E7-420B-398C-BAF0-36E1F2A5764A/AutoCAD%5F2023.1.8%5FUpdate.exe']],
  2022: [['AutoCAD_2022.1.6_Update.exe', 'https://up.autodesk.com/prd/2022/ACD/2FB92E9E-A385-3218-95C2-9693A01076A8/AutoCAD%5F2022.1.6%5FUpdate.exe']],
  2021: [['AutoCAD_2021.1.4_Update_64bit.exe', 'https://up.autodesk.com/NetSWCOM/ACD/2021/AutoCAD%5F2021.1.4%5FUpdate%5F64bit.exe']],
  2020: [['AutoCAD_2020.1.6_Update_64bit.exe', 'https://up.autodesk.com/2020/ACD/DF843175-A667-48E6-BA4B-11CDA9AA9EC9/AutoCAD%5F2020.1.6%5FUpdate%5F64bit.exe']],
  2019: [['AutoCAD_2019.1.4_Update_64bit.exe', 'https://up.autodesk.com/2019/ACD/D35076D3-2449-4C46-BB26-7FFE1B19F583/AutoCAD%5F2019.1.4%5FUpdate%5F64bit.exe']],
  2018: [['AutoCAD_2018.1.2_Update_64bit.exe', 'https://up.autodesk.com/2018/ACD/5C9FB70F-6354-4845-B3E6-9EA501F3C343/AutoCAD%5F2018.1.2%5FUpdate%5F64bit.exe']],
  2017: [['AutoCAD_2017.1.2_Update_64bit.exe', 'https://up.autodesk.com/2017/ACD/AutoCAD%5F2017.1.2%5FUpdate%5F64bit.exe']],
  2016: [['AutoCAD_2016.0.11_Update_x64.exe', 'https://knowledge.autodesk.com/sites/default/files/file%5Fdownloads/AutoCAD%5F2016.0.11%5FUpdate%5Fx64.exe']],
  2015: [['AutoCAD_2015_SP2_64bit.exe', 'https://knowledge.autodesk.com/sites/default/files/file%5Fdownloads/AutoCAD%5F2015%5FSP2%5F64bit.exe']],
};

function buildSoftware(id, name, fullName, description, icon, repo, installers, patches, hasLibraries) {
  const versions = [];
  const years = Object.keys(installers).map(Number).sort((a, b) => b - a);
  for (const year of years) {
    const isLatest = year === Math.max(...years);
    versions.push({
      version: String(year),
      year,
      isLatest,
      installers: installers[year].map(([n, u, l]) => ({ name: n, url: u, lang: l || 'en' })),
      patches: (patches[year] || []).map(([n, u]) => ({ name: n, url: u })),
      libraries: hasLibraries ? [] : [],
    });
  }
  return { id, name, fullName, description, icon, status: 'active', repo, versions };
}

// ── Civil 3D ─────────────────────────────────────────────────
const civilInstallers = {
  2027: [
    ['CIV3D_2027_english_us_win_db_001_002.exe', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2027/CIV3D/01D11119-5E52-3ED3-8B05-87AAED2B0754/SFX/CIV3D%5F2027%5Fenglish%5Fus%5Fwin%5Fdb%5F001%5F002.exe', 'en'],
    ['CIV3D_2027_english_us_win_db_002_002.7z', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2027/CIV3D/01D11119-5E52-3ED3-8B05-87AAED2B0754/SFX/CIV3D%5F2027%5Fenglish%5Fus%5Fwin%5Fdb%5F002%5F002.7z', 'en'],
  ],
  2026: [
    ['CIV3D_2026_English_win_db_001_002.exe', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2026/CIV3D/E81FE5B0-6BD9-3DD6-8B47-B286F77596F3/SFX/CIV3D%5F2026%5FEnglish%5Fwin%5Fdb%5F001%5F002.exe', 'en'],
    ['CIV3D_2026_English_win_db_002_002.7z', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2026/CIV3D/E81FE5B0-6BD9-3DD6-8B47-B286F77596F3/SFX/CIV3D%5F2026%5FEnglish%5Fwin%5Fdb%5F002%5F002.7z', 'en'],
  ],
  2025: [
    ['CIV3D_2025_English_Win_64bit_db_001_002.exe', 'https://trial2.autodesk.com/NetSWDLD/ODIS/prd/2025/CIV3D/3D456298-946E-369A-852A-56ADD40547D0/SFX/CIV3D%5F2025%5FEnglish%5FWin%5F64bit%5Fdb%5F001%5F002.exe', 'en'],
    ['CIV3D_2025_English_Win_64bit_db_002_002.7z', 'https://efulfillment.autodesk.com/NetSWDLD/ODIS/prd/2025/CIV3D/3D456298-946E-369A-852A-56ADD40547D0/SFX/CIV3D%5F2025%5FEnglish%5FWin%5F64bit%5Fdb%5F002%5F002.7z', 'en'],
  ],
  2024: [
    ['Autodesk_Civil_3D_2024_English_Win_64bit_dlm_001_003.sfx.exe', 'https://efulfillment.autodesk.com/NetSWDLD/2024/CIV3D/3B06A92C-EE4A-3D14-88CF-052164D19B8C/SFX/Autodesk%5FCivil%5F3D%5F2024%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F003.sfx.exe', 'en'],
    ['Autodesk_Civil_3D_2024_English_Win_64bit_dlm_002_003.sfx.exe', 'https://efulfillment.autodesk.com/NetSWDLD/2024/CIV3D/3B06A92C-EE4A-3D14-88CF-052164D19B8C/SFX/Autodesk%5FCivil%5F3D%5F2024%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F003.sfx.exe', 'en'],
    ['Autodesk_Civil_3D_2024_English_Win_64bit_dlm_003_003.sfx.exe', 'https://efulfillment.autodesk.com/NetSWDLD/2024/CIV3D/3B06A92C-EE4A-3D14-88CF-052164D19B8C/SFX/Autodesk%5FCivil%5F3D%5F2024%5FEnglish%5FWin%5F64bit%5Fdlm%5F003%5F003.sfx.exe', 'en'],
  ],
  2023: [
    ['Autodesk_Civil_3D_2023_English_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2023/CIV3D/AD211D5C-0BFF-3956-8998-C5C1F8FB5884/SFX/Autodesk%5FCivil%5F3D%5F2023%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'en'],
    ['Autodesk_Civil_3D_2023_English_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2023/CIV3D/AD211D5C-0BFF-3956-8998-C5C1F8FB5884/SFX/Autodesk%5FCivil%5F3D%5F2023%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'en'],
  ],
  2022: [
    ['Autodesk_Civil_3D_2022_English_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2022/CIV3D/10D9CD4B-857C-31F4-9BDD-281EA33D53A7/SFX/Autodesk%5FCivil%5F3D%5F2022%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'en'],
    ['Autodesk_Civil_3D_2022_English_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2022/CIV3D/10D9CD4B-857C-31F4-9BDD-281EA33D53A7/SFX/Autodesk%5FCivil%5F3D%5F2022%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'en'],
  ],
  2021: [
    ['Autodesk_Civil_3D_2021_English_Win_64bit_dlm_001_003.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2021/CIV3D/478CFBB4-5693-4B38-8E20-FF3C00F0A81B/SFX/Autodesk%5FCivil%5F3D%5F2021%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F003.sfx.exe', 'en'],
    ['Autodesk_Civil_3D_2021_English_Win_64bit_dlm_002_003.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2021/CIV3D/478CFBB4-5693-4B38-8E20-FF3C00F0A81B/SFX/Autodesk%5FCivil%5F3D%5F2021%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F003.sfx.exe', 'en'],
    ['Autodesk_Civil_3D_2021_English_Win_64bit_dlm_003_003.sfx.exe', 'https://trial2.autodesk.com/NetSWDLD/2021/CIV3D/478CFBB4-5693-4B38-8E20-FF3C00F0A81B/SFX/Autodesk%5FCivil%5F3D%5F2021%5FEnglish%5FWin%5F64bit%5Fdlm%5F003%5F003.sfx.exe', 'en'],
  ],
  2020: [
    ['Autodesk_Civil_3D_2020_English_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2020/CIV3D/05CC55D9-39BD-4E72-988B-D9303B20AB80/SFX/Autodesk%5FCivil%5F3D%5F2020%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'en'],
    ['Autodesk_Civil_3D_2020_English_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2020/CIV3D/05CC55D9-39BD-4E72-988B-D9303B20AB80/SFX/Autodesk%5FCivil%5F3D%5F2020%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'en'],
  ],
  2019: [
    ['Autodesk_Civil3D_2019_English_Win_64bit_dlm_001_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2019/CIV3D/D6AF6368-9138-431C-8E7B-74B43EC53FFB/SFX/Autodesk%5FCivil3D%5F2019%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F002.sfx.exe', 'en'],
    ['Autodesk_Civil3D_2019_English_Win_64bit_dlm_002_002.sfx.exe', 'https://dds.autodesk.com/NetSWDLD/2019/CIV3D/D6AF6368-9138-431C-8E7B-74B43EC53FFB/SFX/Autodesk%5FCivil3D%5F2019%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F002.sfx.exe', 'en'],
  ],
  2018: [
    ['AutoCAD_Civil3D_2018_English_Win_64bit_dlm_001_003.sfx.exe', 'https://dds.autodesk.com/NET18SWDLD/2018/CIV3D/8AAF1207-A973-4C1C-B5CA-FBDD4376B770/SFX/AutoCAD%5FCivil3D%5F2018%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F003.sfx.exe', 'en'],
    ['AutoCAD_Civil3D_2018_English_Win_64bit_dlm_002_003.sfx.exe', 'https://dds.autodesk.com/NET18SWDLD/2018/CIV3D/8AAF1207-A973-4C1C-B5CA-FBDD4376B770/SFX/AutoCAD%5FCivil3D%5F2018%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F003.sfx.exe', 'en'],
    ['AutoCAD_Civil3D_2018_English_Win_64bit_dlm_003_003.sfx.exe', 'https://dds.autodesk.com/NET18SWDLD/2018/CIV3D/8AAF1207-A973-4C1C-B5CA-FBDD4376B770/SFX/AutoCAD%5FCivil3D%5F2018%5FEnglish%5FWin%5F64bit%5Fdlm%5F003%5F003.sfx.exe', 'en'],
  ],
  2017: [
    ['AutoCAD_Civil3D_2017_English_Win_64bit_dlm_001_003.sfx.exe', 'https://dds.autodesk.com/NET17SWDLD/2017/CIV3D/DLM/AutoCAD%5FCivil3D%5F2017%5FEnglish%5FWin%5F64bit%5Fdlm%5F001%5F003.sfx.exe', 'en'],
    ['AutoCAD_Civil3D_2017_English_Win_64bit_dlm_002_003.sfx.exe', 'https://dds.autodesk.com/NET17SWDLD/2017/CIV3D/DLM/AutoCAD%5FCivil3D%5F2017%5FEnglish%5FWin%5F64bit%5Fdlm%5F002%5F003.sfx.exe', 'en'],
    ['AutoCAD_Civil3D_2017_English_Win_64bit_dlm_003_003.sfx.exe', 'https://dds.autodesk.com/NET17SWDLD/2017/CIV3D/DLM/AutoCAD%5FCivil3D%5F2017%5FEnglish%5FWin%5F64bit%5Fdlm%5F003%5F003.sfx.exe', 'en'],
  ],
  2016: [
    ['Autodesk_AutoCAD_Civil_3D_2016_English_Win_64bit_DLM_001_003.sfx.exe', 'https://dds.autodesk.com/NET16SWDLD/2016/CIV3D/DLM/Autodesk%5FAutoCAD%5FCivil%5F3D%5F2016%5FEnglish%5FWin%5F64bit%5FDLM%5F001%5F003.sfx.exe', 'en'],
    ['Autodesk_AutoCAD_Civil_3D_2016_English_Win_64bit_DLM_002_003.sfx.exe', 'https://dds.autodesk.com/NET16SWDLD/2016/CIV3D/DLM/Autodesk%5FAutoCAD%5FCivil%5F3D%5F2016%5FEnglish%5FWin%5F64bit%5FDLM%5F002%5F003.sfx.exe', 'en'],
    ['Autodesk_AutoCAD_Civil_3D_2016_English_Win_64bit_DLM_003_003.sfx.exe', 'https://dds.autodesk.com/NET16SWDLD/2016/CIV3D/DLM/Autodesk%5FAutoCAD%5FCivil%5F3D%5F2016%5FEnglish%5FWin%5F64bit%5FDLM%5F003%5F003.sfx.exe', 'en'],
  ],
};

const civilPatches = {
  2027: [['C3D_2027_1_Update.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/887521D8-20E6-3A7C-947B-C3D7670F7B2B/C3D%5F2027%5F1%5FUpdate.exe']],
  2026: [['C3D_2026_2_Update.exe', 'https://up1.autodesk.com/prd/2026/CIV3D/744776B5-D3D9-387D-A1CB-81B556C3C56B/C3D%5F2026%5F2%5FUpdate.exe']],
};

// Civil 3D Country Kits (subset — top regions)
const civilLibraries = {
  2027: [
    ['ANZ_Content_C3D_2027.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/99160B32-381B-36A9-844D-6F896DBD10A9/ANZ%5FContent%5FC3D%5F2027.exe', 'Australia/NZ'],
    ['DACH_Content_C3D_2027.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/02588658-CAA7-3F10-9109-878C37EE9C8B/DACH%5FContent%5FC3D%5F2027.exe', 'Germany/Austria/Swiss'],
    ['France_Content_C3D_2027.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/BD55AFA9-E13F-3646-A9A9-E43DD231F714/France%5FContent%5FC3D%5F2027.exe', 'France'],
    ['Japan_Content_C3D_2027.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/40C7ABA9-D92B-3453-BA03-124CBAAE3C2F/Japan%5FContent%5FC3D%5F2027.exe', 'Japan'],
    ['UKIE_Content_C3D_2027.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/54D9DDD2-485D-3B26-B3CA-719C32E2BCAF/UKIE%5FContent%5FC3D%5F2027.exe', 'UK/Ireland'],
    ['Spain_Content_C3D_2027.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/B1C82751-1471-396E-A860-95ADE7C669EA/Spain%5FContent%5FC3D%5F2027.exe', 'Spain'],
    ['Brazil_Content_C3D_2027.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/084A409A-9D7F-3136-A872-7E0379A6D852/Brazil%5FContent%5FC3D%5F2027.exe', 'Brazil'],
    ['India_Content_C3D_2027.exe', 'https://up1.autodesk.com/prd/2027/CIV3D/376FF9DF-E878-3D7B-A2AA-7B065CA93DBC/India%5FContent%5FC3D%5F2027.exe', 'India'],
  ],
  2026: [
    ['DACH_Content_C3D_2026.exe', 'https://up1.autodesk.com/prd/2026/CIV3D/4CB34997-A370-3A3A-93A2-2DCD87FD9054/DACH%5FContent%5FC3D%5F2026.exe', 'Germany/Austria/Swiss'],
    ['UKIE_Content_C3D_2026.exe', 'https://up1.autodesk.com/prd/2026/CIV3D/A40F08D3-FB66-3CFD-A259-4D2555AD5982/UKIE%5FContent%5FC3D%5F2026.exe', 'UK/Ireland'],
    ['Spain_Content_C3D_2026.exe', 'https://up1.autodesk.com/prd/2026/CIV3D/F48C26D4-D4CD-37E4-9CB3-B18DCFA29109/Spain%5FContent%5FC3D%5F2026.exe', 'Spain'],
    ['Brazil_Content_C3D_2026.exe', 'https://up1.autodesk.com/prd/2026/CIV3D/978D2FBA-24CD-3BE3-832A-1C484964306F/Brazil%5FContent%5FC3D%5F2026.exe', 'Brazil'],
    ['India_Content_C3D_2026.exe', 'https://up1.autodesk.com/prd/2026/CIV3D/DB669523-394B-30CA-A4A2-C3FA07D4D9C8/India%5FContent%5FC3D%5F2026.exe', 'India'],
  ],
};

function buildCivilLibraries(libMap) {
  const out = {};
  for (const [y, items] of Object.entries(libMap)) {
    out[y] = items.map(([n, u, r]) => ({ name: n, url: u, region: r }));
  }
  return out;
}

// ── Build software objects ──────────────────────────────────
const cadSW = buildSoftware(
  'cad', 'AutoCAD', 'Autodesk AutoCAD',
  '计算机辅助设计（CAD）软件，用于2D绘图和3D建模', '📐',
  'iamlovedit/AutoCAD', cadInstallers, cadPatches, false
);

const civilSW = buildSoftware(
  'civil3d', 'Civil 3D', 'Autodesk Civil 3D',
  '土木工程与基础设施 BIM 设计软件，用于道路、场地、管网和测量', '🛣️',
  'iamlovedit/Civil3D', civilInstallers, civilPatches, false
);

// Add Civil 3D libraries
const civilLibMap = buildCivilLibraries(civilLibraries);
for (const v of civilSW.versions) {
  if (civilLibMap[v.version]) v.libraries = civilLibMap[v.version];
}

// Replace in data.software (filter out existing cad/civil3d coming-soon)
data.software = data.software.filter(s => !['cad', 'civil3d'].includes(s.id));
data.software.push(cadSW, civilSW);

// Order: revit first, then cad, civil3d
const order = ['revit', 'cad', 'civil3d'];
data.software.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

// ── Write ──────────────────────────────────────────────────
fs.writeFileSync('data.json', JSON.stringify(data, null, 2), 'utf8');

// Stats
let totalInstallers = 0, totalPatches = 0, totalLibs = 0;
for (const sw of data.software) {
  if (sw.status !== 'active') continue;
  for (const v of sw.versions) {
    totalInstallers += v.installers.length;
    totalPatches += v.patches.length;
    totalLibs += v.libraries.length;
  }
}
console.log(`✅ data.json written.`);
console.log(`   Active software : ${data.software.filter(s => s.status === 'active').length}`);
console.log(`   Total versions  : ${data.software.reduce((s, sw) => s + sw.versions.length, 0)}`);
console.log(`   Installers      : ${totalInstallers}`);
console.log(`   Patches         : ${totalPatches}`);
console.log(`   Libraries       : ${totalLibs}`);

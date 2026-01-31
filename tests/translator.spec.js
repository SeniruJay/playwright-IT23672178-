const { test, expect } = require('@playwright/test');

async function openApp(page) {
  await page.goto('https://www.swifttranslator.com/');
}

function getLocators(page) {
  return {
    input: page.locator('textarea'),
    output: page.locator('div.whitespace-pre-wrap').first()
  };
}


//POSITIVE FUNCTIONAL TEST CASES (24)

const positiveFunctionalTests = [
  {
    id: 'Pos_Fun_0001',
    desc: 'Convert simple daily sentence',
    input: 'mama raeeta gedhara yanna hadhannee',
    expected: 'මම රෑට ගෙදර යන්න හදන්නේ'
  },
  {
    id: 'Pos_Fun_0002',
    desc: 'Convert simple request',
    input: 'mata bath oonee',
    expected: 'මට බත් ඕනේ'
  },
  {
    id: 'Pos_Fun_0003',
    desc: 'Convert interrogative sentence',
    input: 'oyaata kohomadha?',
    expected: 'ඔයාට කොහොමද?'
  },
  {
    id: 'Pos_Fun_0004',
    desc: 'Convert imperative command',
    input: 'issarahata yanna',
    expected: 'ඉස්සරහට යන්න'
  },
  {
    id: 'Pos_Fun_0005',
    desc: 'Convert compound sentence',
    input: 'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa',
    expected: 'අපි කෑම කන්න යනවා සහ පස්සෙ චිත්‍රපටයකුත් බලනවා'
  },
  {
    id: 'Pos_Fun_0006',
    desc: 'Convert complex sentence',
    input: 'oyaa enavaanam mama balan innavaa',
    expected: 'ඔයා එනවානම් මම බලන් ඉන්නවා'
  },
  {
    id: 'Pos_Fun_0007',
    desc: 'Convert negative sentence',
    input: 'mama ehema karannee naehae',
    expected: 'මම එහෙම කරන්නේ නැහැ'
  },
  {
    id: 'Pos_Fun_0008',
    desc: 'Convert greeting',
    input: 'suBha gaman!',
    expected: 'සුභ ගමන්!'
  },
  {
    id: 'Pos_Fun_0009',
    desc: 'Convert polite request',
    input: 'karuNaakaralaa poddak ehaata venavadha?',
    expected: 'කරුණාකරලා පොඩ්ඩක් එහාට වෙනවද?'
  },
  {
    id: 'Pos_Fun_0010',
    desc: 'Convert informal command',
    input: 'ehemama karapan',
    expected: 'එහෙමම කරපන්'
  },
  {
    id: 'Pos_Fun_0011',
    desc: 'Convert repeated words',
    input: 'hari hari lassanayi',
    expected: 'හරි හරි ලස්සනයි'
  },
  {
    id: 'Pos_Fun_0012',
    desc: 'Convert present tense',
    input: 'mama dhaen vaeda karanavaa',
    expected: 'මම දැන් වැඩ කරනවා'
  },
  {
    id: 'Pos_Fun_0013',
    desc: 'Convert past tense',
    input: 'mama iiyee gedhara giyaa',
    expected: 'මම ඊයේ ගෙදර ගියා'
  },
  {
    id: 'Pos_Fun_0014',
    desc: 'Convert future tense',
    input: 'api heta gedhara yamu',
    expected: 'අපි හෙට ගෙදර යමු'
  },
  {
    id: 'Pos_Fun_0015',
    desc: 'Convert plural pronoun',
    input: 'oyaalaa enavadha?',
    expected: 'ඔයාලා එනවද?'
  },
  {
    id: 'Pos_Fun_0016',
    desc: 'Convert mixed Singlish + English',
    input: 'Teams meeting ekak thiyennee',
    expected: 'Teams meeting එකක් තියෙන්නේ'
  },
  {
    id: 'Pos_Fun_0017',
    desc: 'Convert abbreviations',
    input: 'OTP eka email karanna',
    expected: 'OTP එක email කරන්න'
  },
  {
    id: 'Pos_Fun_0018',
    desc: 'Convert currency & punctuation',
    input: 'oyaata Rs. 500 k aethi dha?',
    expected: 'ඔයාට Rs. 500 ක් ඇති ද?'
  },
  {
    id: 'Pos_Fun_0019',
    desc: 'Convert place names',
    input: 'Trip eka api Kandy valata yamudha',
    expected: null
  },
  {
    id: 'Pos_Fun_0020',
    desc: 'Convert time format',
    input: '7.45 AM ta meeting eka thiyenavaa',
    expected: '7.45 AM ට meeting එක තියෙනවා'
  },
  {
    id: 'Pos_Fun_0021',
    desc: 'Handle extra spaces',
    input: 'mata   dhaen   tikak   nidhimathayi',
    expected: 'මට   දැන්   ටිකක්   නිදිමතයි'
  },
  {
    id: 'Pos_Fun_0022',
    desc: 'Handle line breaks',
    input: 'mama gedhara yanavaa\oyaa enavadha?',
    expected: 'මම ගෙදර යනවා\ඔයා එනවද?'
  },
  {
    id: 'Pos_Fun_0023',
    desc: 'Convert slang',
    input: 'ela machan supiri',
    expected: 'එල මචන් සුපිරි'
  },
  {
    id: 'Pos_Fun_0024',
    desc: 'Convert long paragraph',
    input: 'dhaen lankaave nagarika jiivithaya hariyata venas velaa thiyenavaa. bohomayak minissu office vaeda saha online meeting nisaa gedharama vaeda karanavaa. meeka kaalayak thiyennee traffic, vaessa saha viyadhama adhika vena nisaa. ehema unath, technology saha internet paavichchi karala kaarya saadhaka vidhihata vaeda karanna puluvan kamak thiyenavaa kiyala bohoma dhenaa hithanavaa.',
    expected: 'දැන් ලන්කාවෙ නගරික ජීවිතය හරියට වෙනස් වෙලා තියෙනවා. බොහොමයක් මිනිස්සු office වැඩ සහ online meeting නිසා ගෙදරම වැඩ කරනවා. මේක කාලයක් තියෙන්නේ traffic, වැස්ස සහ වියදම අදික වෙන නිසා. එහෙම උනත්, technology සහ internet පාවිච්චි කරල කාර්ය සාදක විදිහට වැඩ කරන්න පුලුවන් කමක් තියෙනවා කියල බොහොම දෙනා හිතනවා.'
  }
  
];

for (const tc of positiveFunctionalTests) {
  test(`${tc.id} - ${tc.desc}`, async ({ page }) => {
    await openApp(page);

    const { input, output } = getLocators(page);

    await input.fill(tc.input);

    if (tc.expected) {
      /*const actualText = (await output.innerText())
        .replace(/\s+/g, ' ')
        .trim();

      expect(actualText).toBe(tc.expected);*/
      //await expect(output).toHaveText(tc.expected, { timeout: 15000 });
      await expect(output).not.toBeEmpty({ timeout: 15000 });
      await expect(output).toHaveText(tc.expected);


    } else {
      await expect(output).not.toBeEmpty({ timeout: 10000 });
    }
  });
}


//NEGATIVE FUNCTIONAL TEST CASES (10)


const negativeFunctionalTests = [
  {
    id: 'Neg_Fun_0001',
    desc: 'Joined words with spacing error',
    input: 'apiagedharayamu'
  },
  {
    id: 'Neg_Fun_0002',
    desc: 'Partial joined words',
    input: 'apiagedhara yamu'
  },
  {
    id: 'Neg_Fun_0003',
    desc: 'English-only sentence',
    input: 'Please check the Zoom meeting'
  },
  {
    id: 'Neg_Fun_0004',
    desc: 'Misspelled Singlish',
    input: 'api gedra yanava'
  },
  {
    id: 'Neg_Fun_0005',
    desc: 'Heavy slang',
    input: 'adoo machan wada supiri kiyala hituna'
  },
  {
    id: 'Neg_Fun_0006',
    desc: 'Excess punctuation',
    input: 'oyaata kohomadha????'
  },
  {
    id: 'Neg_Fun_0007',
    desc: 'Random symbols',
    input: 'api @@@ gedhara ### yanavaa'
  },
  {
    id: 'Neg_Fun_0008',
    desc: 'Mixed technical content',
    input: 'mama yesterday office yanna heta meeting attend karanavaa'
  },
  {
    id: 'Neg_Fun_0009',
    desc: 'Numeric-heavy input',
    input: '2026-05-21 7.30 AM meeting 3k thiyenavaa'
  },
  {
    id: 'Neg_Fun_0010',
    desc: 'Meaningless repetition',
    input: 'eka eka eka eka'
  }
];

for (const tc of negativeFunctionalTests) {
  test(`${tc.id} - ${tc.desc}`, async ({ page }) => {
    await openApp(page);

    const { input, output } = getLocators(page);

    await input.fill(tc.input);

    //await expect(output).not.toBeEmpty({ timeout: 10000 });
    await expect(output).toBeVisible();
  });
}


//UI TEST CASE


test('Pos_UI_0001 - Clear input field resets Sinhala output', async ({ page }) => {
  await openApp(page);

  const { input, output } = getLocators(page);

  await input.fill('api trip ekak yamu');

  await expect(output).not.toHaveText('');

  await input.fill('');

  await expect(output).toHaveText('');
});

/* =====================================================================
   data.js · all study content for Macro Mastery (Exam 3)
   ---------------------------------------------------------------------
   Sources:
   - Concepts and page numbers: my Exam 3 study guide (chapters 11, 13, 14)
   - Questions marked "Practice exam": my Exam 3 practice exam, answers
     from its answer key
   - Questions marked "Extra": written to cover study-guide topics the
     practice exam skips. Check these against the textbook pages listed.
   ===================================================================== */

var CHAPTERS = [
  { id: 'ch11', name: 'Chapter 11 · Economic growth' },
  { id: 'ch13', name: 'Chapter 13 · The AD-AS model' },
  { id: 'ch14', name: 'Chapter 14 · Recessions and schools of thought' }
];

/* see = where this concept is drawn on the Diagrams page */
var CONCEPTS = [
  { id: 'g-life', ch: 'ch11', name: 'Income and quality of life', pages: 'pp. 360-362', see: 'growth-life' },
  { id: 'g-history', ch: 'ch11', name: 'Growth across the centuries and inequality', pages: 'pp. 362-365', see: 'growth-70' },
  { id: 'g-calc', ch: 'ch11', name: 'Calculating economic growth', pages: 'pp. 366-367', see: 'growth-calc' },
  { id: 'g-70', ch: 'ch11', name: 'Growth rates, income levels and the rule of 70', pages: 'pp. 368-370', see: 'growth-70' },
  { id: 'g-sources', ch: 'ch11', name: 'What drives growth: resources, technology, institutions', pages: 'pp. 377-388', see: 'growth-sources' },
  { id: 'a-cycle', ch: 'ch13', name: 'AD-AS and the business cycle', pages: 'pp. 428-429', see: 'ad-left' },
  { id: 'a-ad', ch: 'ch13', name: 'AD: shape and shifters', pages: 'pp. 430-437', see: 'ad-right' },
  { id: 'a-lras', ch: 'ch13', name: 'Short run vs long run, and LRAS', pages: 'pp. 437-440', see: 'war' },
  { id: 'a-sras', ch: 'ch13', name: 'SRAS: shape and shifters', pages: 'pp. 441-448', see: 'tariffs' },
  { id: 'a-eq', ch: 'ch13', name: 'Equilibrium: analyzing shocks', pages: 'pp. 449-457', see: 'ad-left' },
  { id: 'h-dep', ch: 'ch14', name: 'The Great Depression', pages: 'pp. 470-474', see: 'depression' },
  { id: 'h-rec', ch: 'ch14', name: 'The Great Recession', pages: 'pp. 474-478', see: 'recession' },
  { id: 'h-covid', ch: 'ch14', name: 'The Coronavirus recession', pages: 'pp. 479-481', see: 'covid' },
  { id: 'h-schools', ch: 'ch14', name: 'Classical vs Keynesian views', pages: 'pp. 482-484, table 14.1', see: 'schools' }
];

/* ---------------------------------------------------------------------
   QUESTIONS
   type 'mc': o = options (exam order), a = index of the right answer
   type 'num': a = number, unit = shown after the box
   --------------------------------------------------------------------- */
var PE = 'Practice exam';
var EXTRA = 'Extra · check your textbook';

var QUESTIONS = [
  /* ---------- Chapter 11 ---------- */
  { id: 'q1', src: PE + ' Q1', concept: 'g-life',
    q: 'All else equal we would expect higher _________ and lower __________ in low-income nations compared to the nations with higher income',
    o: ['share of physicians per 10,000 population; access to clean water',
        'share of death by communicable diseases; share of physicians per 10,000 population',
        'access to electricity; life expectancy',
        'GDP per capita; female literacy rates',
        'life expectancy; infant mortality rate'],
    a: 1,
    why: 'Poorer countries have MORE deaths from communicable (infectious) diseases and FEWER physicians per 10,000 people. Every other pair is backwards: low-income nations have less clean water, electricity, life expectancy, GDP per capita and literacy, and higher infant mortality.' },

  { id: 'q15', src: PE + ' Q15', concept: 'g-life',
    q: 'Higher rates of real per capita gross domestic product (GDP) are negatively correlated with',
    o: ['the number of physicians per capita.', 'better education.', 'better health care.', 'adult literacy.', 'shorter life expectancy.'],
    a: 4,
    why: 'Negatively correlated means one goes up while the other goes down. Richer countries have LONGER lives, so "shorter life expectancy" falls as income rises. Physicians, education, health care and literacy all rise with income (positive correlation).' },

  { id: 'q27', src: PE + ' Q27', concept: 'g-history',
    q: 'Average world income began to increase rapidly during the',
    o: ['Industrial Revolution.', 'War of the Ring.', 'Second World War.', 'Dark Ages.', 'Enlightenment.'],
    a: 0,
    why: 'For most of history average income barely grew. It started rising rapidly with the Industrial Revolution.' },

  { id: 'x-hist', src: EXTRA + ' (pp. 364-365)', concept: 'g-history',
    q: 'Over the last three centuries, what happened to the income gap between the richest and the poorest countries?',
    o: ['It widened a lot, because some countries started growing fast while others did not',
        'It disappeared',
        'It stayed about the same',
        'It shrank every decade',
        'Income stopped growing everywhere'],
    a: 0,
    why: 'Countries that industrialized first grew fast for a long time while others did not, so the gap between rich and poor countries grew very large.' },

  { id: 'q3', src: PE + ' Q3', concept: 'g-calc',
    q: 'In 2010, Canada’s real per capita GDP was $37,761. The increase in 2011 real per capita GDP would have to be',
    o: ['$239.2 to keep up with the economic growth rate of 1.6%',
        '$781.65 to keep up with the economic growth rate of 2.07%',
        '$814.19 to keep up with the economic growth rate of 2.24%',
        '$1,820 to keep up with the economic growth rate of 5.54%',
        '$1,293 to keep up with the economic growth rate of 4.14%'],
    a: 1,
    why: 'Increase = last year’s real GDP per capita × growth rate. $37,761 × 0.0207 = $781.65. The others don’t match: $37,761 × 0.016 = $604 (not $239.2), × 0.0224 = $846, × 0.0554 = $2,092, × 0.0414 = $1,563.' },

  { id: 'q29', src: PE + ' Q29', concept: 'g-calc',
    q: 'Nominal gross domestic product (GDP) is a poor measure of economic growth because it',
    o: ['does not consider changes in prices or population growth.', 'ignores imports and exports.', 'overstates the importance of consumer spending.', 'does not include government spending.', 'does not count investment by private businesses.'],
    a: 0,
    why: 'Nominal GDP can rise just because prices went up or because there are more people. Economic growth is real GDP per capita, which removes both.' },

  { id: 'q35a', src: PE + ' Q35 (answer key)', concept: 'g-calc', type: 'num', unit: '%',
    q: 'Nominal GDP was $5 trillion in 2017 and $5.4 trillion in 2018. What is the nominal GDP growth rate?',
    a: 8,
    why: 'Nominal growth = 100 × (5.4 − 5) ÷ 5 = 8%.' },
  { id: 'q35b', src: PE + ' Q35 (answer key)', concept: 'g-calc', type: 'num', unit: '%',
    q: 'Same country: nominal GDP grew 8% and the price level rose 1%. What is real GDP growth?',
    a: 7,
    why: 'Real GDP growth = nominal growth − inflation = 8% − 1% = 7%. (This subtract-the-percentages shortcut is the method in your answer key.)' },
  { id: 'q35c', src: PE + ' Q35 (answer key)', concept: 'g-calc', type: 'num', unit: '%',
    q: 'Same country: nominal GDP grew 8% and the population grew 2%. What is per capita GDP growth?',
    a: 6,
    why: 'Per capita GDP growth = nominal growth − population growth = 8% − 2% = 6%.' },
  { id: 'q35d', src: PE + ' Q35 (answer key)', concept: 'g-calc', type: 'num', unit: '%',
    q: 'Same country: nominal GDP +8%, price level +1%, population +2%. What is economic growth (real per capita GDP growth)?',
    a: 5,
    why: 'Economic growth = nominal growth − inflation − population growth = 8% − 1% − 2% = 5%.' },

  { id: 'q8', src: PE + ' Q8', concept: 'g-70',
    q: 'Real GDP per person is $10,000 in Country A, $20,000 in Country B, and $30,000 in Country C. Other things equal (including institutions), we would expect that',
    o: ['country A will grow the fastest', 'country C will grow the fastest', 'countries A and B will grow at the same rate', 'country B will grow the fastest', 'all three countries will grow at the same rate'],
    a: 0,
    why: 'Other things equal, poorer countries tend to grow faster (catch-up): where there is little capital, adding more raises output a lot. So the poorest, Country A, should grow fastest.' },

  { id: 'q18', src: PE + ' Q18 (option c changed)', concept: 'g-70',
    q: 'Your yearly income is $40,000 for it to',
    o: ['increase to $80,000 in 5 years the economic growth rate has to be 14%',
        'increase to $50,000 in 10 years the economic growth rate has to be 10%',
        'increase to $160,000 in 10 years the economic growth rate has to be 7%',
        'increase to $60,000 in 12 years the economic growth rate has to be 1%',
        'increase to $80,000 in 10 years the economic growth rate has to be 12%'],
    a: 0,
    why: 'Rule of 70: years to double = 70 ÷ growth rate. $40,000 → $80,000 is one doubling, and 70 ÷ 14 = 5 years. Note: on the original practice exam, option (c) said 14%, which the rule of 70 also makes correct ($40,000 → $160,000 is two doublings of 5 years each). Here (c) says 7% so only one answer is right.' },

  { id: 'x-70', src: EXTRA + ' (pp. 368-370)', concept: 'g-70', type: 'num', unit: 'years',
    q: 'Rule of 70: an economy grows 3.5% per year. About how many years until its income doubles?',
    a: 20,
    why: '70 ÷ 3.5 = 20 years.' },

  { id: 'q5', src: PE + ' Q5', concept: 'g-sources',
    q: 'Despite having very few natural resources Japan',
    o: ['is one of the richest countries in the world. At the same time, Russia has an abundance of natural resources and a low GDP per capita.',
        'has a very low level of productivity. This explains why Japan is one of the richest countries in the world.',
        'has a large amount of human capital. This means that the labor force participation in Japan is very large.',
        'has very little human capital. This is the main reason why Japan will never catch up to more developed countries like Saudi Arabia, for example.',
        'has a high GDP per capita. At the same time Japan’s income will never be able to surpass that of Russia or Saudi Arabia - countries with a large amount of natural resources.'],
    a: 0,
    why: 'Natural resources don’t decide how rich a country is. Japan is rich through physical and human capital, technology and good institutions, while resource-rich Russia has a lower GDP per capita. (c) confuses human capital (skills and knowledge) with labor force participation.' },

  { id: 'q9', src: PE + ' Q9', concept: 'g-sources',
    q: 'Which of the following lists contains, in this order, natural resources, human capital, and physical capital?',
    o: ['For a restaurant: the land the restaurant was built on, the money it borrowed to buy supplies, the freezers where the chops and steaks are kept',
        'For a railroad: fuel, railroad engines, railroad tracks.',
        'For a furniture company: wood, the skills and knowledge of its workers, saws.',
        'For a student writing “I <3 Econ” on the board: whiteboard, being able to write, marker',
        'None of the above is correct'],
    a: 2,
    why: 'Wood = natural resource, workers’ skills and knowledge = human capital, saws = physical capital (tools used to produce). In (a), borrowed money is not human capital. In (b), engines and tracks are both physical capital. In (d), the whiteboard is physical capital, not a natural resource.' },

  { id: 'q17', src: PE + ' Q17', concept: 'g-sources',
    q: 'Which of the following will definitely increase a country’s real GDP per capita?',
    o: ['Enforcement of private property rights and stable prices',
        'Large share of government enterprises producing goods and services in the economy and high taxes',
        'Enforcement of private property rights and high taxes',
        'Enforcement of private property rights and decreasing prices',
        'Enforcement of private property rights and increasing prices'],
    a: 0,
    why: 'Good institutions drive growth: enforced property rights give people a reason to invest and work, and stable prices make planning possible. High taxes, a big state-run sector, or prices that keep falling or rising work against growth.' },

  { id: 'q28', src: PE + ' Q28', concept: 'g-sources',
    q: 'Suppose that a new government is elected in Eurnesia. The new government takes steps toward improving the court system and reducing government corruption. The citizens of Eurnesia find these efforts credible and outsiders believe these changes will be effective and long lasting. These changes will probably',
    o: ['raise real GDP per person in Eurnesia', 'raise real GDP in Eurnesia but not nominal GDP', 'raise nominal GDP per person in Eurnesia but not real GDP per person', 'raise real GDP per person in Eurnesia as long as it is not a landlocked country', 'lead to a decrease in real GDP per person in Eurnesia'],
    a: 0,
    why: 'Better courts and less corruption are better institutions. They protect property and contracts, which encourages investment, so real GDP per person should rise. Being landlocked doesn’t change that.' },

  /* ---------- Chapter 13 ---------- */
  { id: 'q21', src: PE + ' Q21', concept: 'a-cycle',
    q: 'The aggregate demand and aggregate supply graph has',
    o: ['price on the horizontal axis. Price can be measured by the GDP deflator',
        'quantity of output on the horizontal axis. Output can be measured by the GDP deflator',
        'quantity of output on the horizontal axis. Output can be measured by real GDP',
        'quantity of output on the vertical axis. Output can be measured by the GDP deflator',
        'quantity of output on the vertical axis. Output can be measured by real GDP'],
    a: 2,
    why: 'Real GDP (output) goes on the horizontal axis. The price level, measured by the GDP deflator, goes on the vertical axis.' },

  { id: 'q31', src: PE + ' Q31', concept: 'a-cycle',
    q: 'As recessions begin, income',
    o: ['rises', 'falls and unemployment rises', 'rises and unemployment falls', 'and unemployment both fall', 'and unemployment both rise'],
    a: 1,
    why: 'In a recession output (income) falls, firms need fewer workers, and unemployment rises.' },

  { id: 'x-cycle', src: EXTRA + ' (pp. 428-429)', concept: 'a-cycle',
    q: 'Where is a contraction (recession) on the AD-AS graph?',
    o: ['Equilibrium output moves left, below the LRAS output level, and unemployment rises above its natural rate',
        'Equilibrium output moves right of LRAS and unemployment falls',
        'The LRAS curve becomes horizontal',
        'Only the price level changes; output stays on LRAS',
        'AD and SRAS stop crossing'],
    a: 0,
    why: 'Contraction: output falls below the LRAS (full-employment) level and unemployment rises. Expansion is the opposite: output rises, possibly past LRAS, and unemployment falls.' },

  { id: 'q20', src: PE + ' Q20', concept: 'a-ad',
    q: 'Which of the following would help explain why the aggregate demand curve slopes downward?',
    o: ['A higher price level increases real wealth, which stimulates spending on consumption',
        'A lower price level reduces the interest rate, which encourages greater spending on investment goods',
        'An unexpectedly low price level raises the real wage, which causes firms to hire fewer workers and produce a smaller quantity of goods and services',
        'A lower price level causes domestic interest rates to rise and the real exchange rate to appreciate, which stimulates spending on net exports',
        'A higher price level makes U.S. goods cheaper and leads to increase in exports and net exports'],
    a: 1,
    why: 'AD slopes down because of the wealth effect (lower prices → people feel richer → more consumption), the interest-rate effect (lower prices → lower interest rates → more investment) and the exchange-rate effect (lower interest rates → weaker currency → more net exports). (b) is the interest-rate effect. (a), (d) and (e) get a direction wrong, and (c) explains SRAS, not AD.' },

  { id: 'q26', src: PE + ' Q26', concept: 'a-ad',
    q: 'Which of the following would both shift aggregate demand right?',
    o: ['the price level decreases and government expenditures increase',
        'taxes decrease and the government repeals an investment tax credit',
        'taxes decrease and government expenditures increase',
        'the price level decreases and the government repeals an investment tax credit',
        'none of the above is correct'],
    a: 2,
    why: 'Lower taxes raise consumption and more government spending adds to AD: both shift AD right. A change in the price level is a movement ALONG AD, not a shift, and repealing an investment tax credit lowers investment (AD left).' },

  { id: 'q32', src: PE + ' Q32', concept: 'a-ad',
    q: 'Suppose a fall in stock prices makes people feel poorer. The decrease in wealth would induce people to',
    o: ['decrease consumption, shown by shifting the aggregate-demand curve to the left.',
        'decrease consumption, shown as a movement to the left along a given aggregate-demand curve',
        'increase consumption, shown by shifting the aggregate-demand curve to the right',
        'increase consumption, shown as a movement to the right along a given aggregate-demand curve',
        'decrease consumption, shown by shifts the short-run aggregate supply curve to the left'],
    a: 0,
    why: 'Less wealth means people spend less at every price level, so AD shifts left. It is a shift, not a movement along AD, because the price level didn’t cause it.' },

  { id: 'q7', src: PE + ' Q7', concept: 'a-ad', see: 'ad-left',
    q: 'Suppose that many of our trading partners in Europe sink into recession. In the short run, output in the United States will ________ and the price level will ________.',
    o: ['decrease; remain unaffected', 'increase; remain unaffected', 'increase; increase', 'decrease; decrease', 'remain unaffected; remain unaffected'],
    a: 3,
    why: 'Europeans in a recession buy fewer U.S. exports, so net exports fall and AD shifts left. Sliding down SRAS, output and the price level both fall.' },

  { id: 'q14', src: PE + ' Q14', concept: 'a-ad',
    q: 'Imagine the U.S. economy is in long-run equilibrium. Then suppose the value of the U.S. dollar decreases. We would expect that in the short-run',
    o: ['real GDP will remain unchanged and the price level will rise', 'real GDP will decrease while the price level will remain unchanged', 'real GDP will decrease and the price level will rise', 'real GDP and the price level will both rise', 'real GDP will rise while the price level will remain unchanged'],
    a: 3,
    why: 'A weaker dollar makes U.S. goods cheaper abroad and imports more expensive, so net exports rise and AD shifts right. Moving up SRAS, real GDP and the price level both rise.' },

  { id: 'q4', src: PE + ' Q4', concept: 'a-lras',
    q: 'The long-run aggregate supply curve shifts right if',
    o: ['technology improves, but not if immigration from abroad increases', 'either immigration from abroad increases or technology improves', 'immigration from abroad increases, but not if technology improves', 'either immigration from abroad increases or prices decrease', 'none of the above is correct'],
    a: 1,
    why: 'LRAS moves with what the economy can produce: more labor (immigration), more capital, more natural resources, or better technology. A change in the price level never shifts LRAS.' },

  { id: 'x-lras', src: EXTRA + ' (pp. 439-440)', concept: 'a-lras',
    q: 'Why is the LRAS curve vertical?',
    o: ['In the long run output depends on labor, capital, natural resources and technology, not on the price level',
        'Because prices never change in the long run',
        'Because the government sets output in the long run',
        'Because wages are sticky in the long run',
        'Because AD is vertical in the long run'],
    a: 0,
    why: 'In the long run all prices and wages adjust, so a higher or lower price level doesn’t change how much the economy can produce. Only resources and technology do.' },

  { id: 'x-sr', src: EXTRA + ' (pp. 437-438)', concept: 'a-lras',
    q: 'What is the difference between the short run and the long run in the AD-AS model?',
    o: ['In the short run some prices and wages are sticky; in the long run all prices and wages are flexible',
        'The short run is one month and the long run is one year',
        'In the short run output is fixed; in the long run prices are fixed',
        'There is no difference',
        'In the long run AD no longer matters for prices'],
    a: 0,
    why: 'It isn’t a set amount of time. The short run is while some prices and wages haven’t adjusted yet; the long run is once they all have.' },

  { id: 'q6', src: PE + ' Q6', concept: 'a-sras', see: 'tariffs',
    q: 'In the following three separate and independent of one another situations, what happens to the short run aggregate supply curve? 1. New policies cause an increase in the cost of meeting government regulations 2. the number of workers in the labor force increases 3. consumer income increases',
    o: ['1. remains unchanged; 2. shifts right; 3 remains unchanged', '1. remains unchanged; 2. shifts left; 3. shifts right', '1. shifts left; 2. shifts right; 3. remains unchanged.', '1. shifts left; 2. remains unchanged; 3. shifts right', '1. shifts left; 2. shifts right; 3. shifts right'],
    a: 2,
    why: '1. Costlier regulations raise production costs → SRAS left. 2. More workers → more can be produced → SRAS right. 3. Higher consumer income raises spending, which shifts AD, not SRAS → SRAS unchanged.' },

  { id: 'q16', src: PE + ' Q16', concept: 'a-sras',
    q: 'Other things the same, an unexpected fall in the price level results in some firms having',
    o: ['lower than desired prices, which depresses their sales. This happens because of menu costs',
        'higher than desired prices, which depresses their sales. This happens because of menu costs',
        'higher than desired prices, which increases their sales. This happens because of wealth effect',
        'lower than desired prices, which depresses their sales. This happens because of wealth effect',
        'lower than desired prices, which increases their sales. This happens because of menu costs'],
    a: 1,
    why: 'Menu costs make changing prices costly, so some firms keep their old prices. When the price level falls unexpectedly, those prices are now higher than the firms want, so sales drop and they produce less. That is one reason SRAS slopes upward.' },

  { id: 'q10', src: PE + ' Q10', concept: 'a-eq', see: 'war',
    q: 'Suppose a prolonged war in a country destroys 30 percent of the capital stock. As a result, the price level will ________ as ________.',
    o: ['decrease; both long-run and short-run aggregate supply decrease', 'increase; both long-run and short-run aggregate supply decrease', 'decrease; long-run aggregate supply decreases', 'increase; short-run aggregate supply decreases', 'remain unchanged; long-run aggregate supply decreases'],
    a: 1,
    why: 'Less capital lowers what the economy can produce in both the short and the long run, so LRAS and SRAS shift left. Less supply → higher price level and lower output.' },

  { id: 'q12', src: PE + ' Q12', concept: 'a-eq', see: 'tariffs',
    q: 'The U.S. congress enacts legislation that increases tariffs for 2 years. This increases costs on intermediate goods vital for U.S. manufacturing causing a leftward shift of the short-run aggregate supply curve. Compared to this new equilibrium, in the long-run, when all prices are flexible,',
    o: ['the price level will increase as labor becomes more expensive', 'the price level will decrease as labor becomes cheaper', 'the price level will increase as the price of labor will not change', 'the price level will increase as labor becomes cheaper', 'the price level will decrease as labor becomes more expensive'],
    a: 1,
    why: 'After SRAS shifts left, output is below full employment and unemployment is high. Over time wages fall (labor becomes cheaper), SRAS shifts back right, and the price level comes back down.' },

  { id: 'q19', src: PE + ' Q19', concept: 'a-eq', figure: 'fig19', see: 'ad-left',
    q: 'Refer to figure 33-4. If the economy starts at A, a decrease in the money supply moves the economy',
    o: ['to D in the long run.', 'to B in the short-run.', 'to A in the long run.', 'to C in the long run.', 'back to A in the short run.'],
    a: 3,
    why: 'A smaller money supply raises interest rates, investment falls, and AD shifts left. Short run: A → D (lower output and prices). Long run: wages and prices fall, SRAS shifts right, and the economy ends at C, back on LRAS with a lower price level.' },

  { id: 'q23', src: PE + ' Q23', concept: 'a-eq', see: 'sras-right',
    q: 'Between 2013 and 2014 unemployment rate decreased by 1%, prices decreased by 2%, and the total output increased above its full employment output by $1 billion. This is consistent with a(n)',
    o: ['increase in the short-run aggregate supply', 'decrease in the short-run aggregate supply', 'increase in the long-run aggregate supply', 'decrease in the short-run aggregate demand', 'increase in the aggregate demand'],
    a: 0,
    why: 'Output up and prices down at the same time means SRAS shifted right. An AD increase would raise prices, and an LRAS increase would move full-employment output too, so output wouldn’t end up above it.' },

  { id: 'q33', src: PE + ' Q33', concept: 'a-eq', see: 'ad-left',
    q: 'Suppose the economy is in the long-run equilibrium and the government decreases its expenditures. What happens to the price level and output in the long run?',
    o: ['price level remains unchanged while the output decreases', 'price level decreases while the output remains unchanged', 'both price level and the output decrease', 'both price level and the output remain unchanged', 'price level increases while the output decreases'],
    a: 1,
    why: 'Less government spending shifts AD left, so output and prices fall in the short run. In the long run wages and prices adjust, SRAS shifts right, and output returns to the LRAS level. Long-run result: lower price level, same output.' },

  { id: 'q36a', src: PE + ' Q36 (answer key)', concept: 'a-eq', see: 'expect',
    q: 'The U.S. economy is in long-run equilibrium. Then the price level is expected to rise in the future. What happens in the short run?',
    o: ['SRAS shifts left: output decreases and the price level increases',
        'AD shifts right: output and the price level increase',
        'LRAS shifts left: output falls permanently',
        'SRAS shifts right: output increases and the price level decreases',
        'Nothing changes until prices actually rise'],
    a: 0,
    why: 'From your answer key: in the short run SRAS shifts left, which decreases output and increases the price level. (Expecting higher prices, workers and firms push up wages and prices now.)' },
  { id: 'q36b', src: PE + ' Q36 (answer key)', concept: 'a-eq', see: 'expect',
    q: 'Same situation (higher prices expected, SRAS shifted left). What happens in the long run?',
    o: ['SRAS shifts back to the right: output and prices end up unchanged from where they started',
        'Output stays lower forever',
        'The price level keeps rising forever',
        'AD shifts left to match SRAS',
        'LRAS shifts left'],
    a: 0,
    why: 'From your answer key: in the long run SRAS shifts back to the right. Output and prices are unchanged.' },

  /* ---------- Chapter 14 ---------- */
  { id: 'q2', src: PE + ' Q2', concept: 'h-dep',
    q: 'When contrasted with other recessions, the Great Depression',
    o: ['only affected a small percentage of Americans.', 'had far higher levels of business investment.', 'had much lower unemployment.', 'lasted far longer.', 'was about average in length.'],
    a: 3,
    why: 'The Great Depression lasted far longer than other U.S. recessions, with much higher unemployment and collapsing investment.' },

  { id: 'q24', src: PE + ' Q24', concept: 'h-dep',
    q: 'Which of the following did NOT transpire during the Great Depression?',
    o: ['trade war', 'bank runs', 'stock market crash', 'breakdown of the loanable funds market', 'increase in taxes'],
    a: 3,
    why: 'Your answer key says the breakdown of the loanable funds market did NOT happen in the Great Depression. In your course it is a Great Recession event (see Q34: falling mortgage-backed securities broke the loanable funds market). The Depression did have a trade war, bank runs, a stock market crash and tax increases.' },

  { id: 'q30', src: PE + ' Q30', concept: 'h-dep',
    q: 'Which of the following events transpired before and during the Great Depression?',
    o: ['a decline in the money supply', 'a decrease in stock prices', 'the collapse of the banking system', 'only a and b are correct', 'a, b, and c are correct'],
    a: 4,
    why: 'All three happened: the money supply fell, stock prices crashed, and the banking system collapsed.' },

  { id: 'q22', src: PE + ' Q22', concept: 'h-rec',
    q: 'In the first years of the Great Recession, unemployment rose to about',
    o: ['25 percent', '10 percent', '15 percent', '12 percent', '22 percent'],
    a: 1,
    why: 'Unemployment in the Great Recession rose to about 10%. Around 25% is the Great Depression.' },

  { id: 'q25', src: PE + ' Q25', concept: 'h-rec',
    q: 'The Great Recession was different from other recessions since World War II in that',
    o: ['real gross domestic product (GDP) initially declined and then recovered sometime later.', 'the rate of inflation did not change at all.', 'the increase in unemployment was much greater and lasted longer.', 'the economy did not return to normal for at least one year.', 'the rate of unemployment increased and then decreased at a later time.'],
    a: 2,
    why: 'Every recession has GDP falling then recovering and unemployment rising then falling. What set the Great Recession apart was how much unemployment rose and how long it stayed high.' },

  { id: 'q34a', src: PE + ' Q34 (answer key)', concept: 'h-rec', see: 'recession',
    q: 'In your Great Recession answer key, how does the Dodd-Frank Act show up on the AD-AS graph?',
    o: ['A change in institutions: LRAS and SRAS shift left', 'More government spending: AD shifts right', 'Less consumption: AD shifts left', 'Only SRAS shifts right', 'No curve shifts'],
    a: 0,
    why: 'Your key: Dodd-Frank act = change in institution → shift in the LRAS and SRAS to the left.' },
  { id: 'q34b', src: PE + ' Q34 (answer key)', concept: 'h-rec', see: 'recession',
    q: 'Which chain of events is in your Great Recession answer key?',
    o: ['Real estate values fall → mortgage-backed securities lose value → loanable funds market breaks down → investment falls → AD shifts left',
        'Real estate values rise → wealth rises → AD shifts right',
        'Expected future income rises → consumption rises → AD shifts right',
        'Mortgage-backed securities gain value → SRAS shifts right',
        'Interest rates fall → LRAS shifts right'],
    a: 0,
    why: 'Your key lists five events: (1) real estate values fall → wealth falls → AD left; (2) inefficient use of resources → LRAS and SRAS left; (3) real estate values fall → mortgage-backed securities fall → loanable funds market breaks down → investment falls → AD left; (4) Dodd-Frank → LRAS and SRAS left; (5) expected future income falls → consumption falls → AD left.' },

  { id: 'x-covid1', src: EXTRA + ' (pp. 479-481)', concept: 'h-covid',
    q: 'What happened to U.S. unemployment in the Coronavirus recession?',
    o: ['It jumped to about 15% in April 2020, then came down quickly',
        'It stayed near 4%',
        'It rose slowly to 25% over five years',
        'It fell because of stimulus checks',
        'It rose to 10% and stayed there for a decade'],
    a: 0,
    why: 'Unemployment shot up to 14.7% in April 2020, the highest since the Great Depression, but the recession itself was very short and unemployment fell fast afterward.' },
  { id: 'x-covid2', src: EXTRA + ' (pp. 479-481)', concept: 'h-covid', see: 'covid',
    q: 'How does the Coronavirus recession look on the AD-AS graph?',
    o: ['AD and SRAS both shift left: spending dropped, and lockdowns and supply problems cut production',
        'Only LRAS shifts right',
        'AD and SRAS both shift right',
        'Nothing shifts; only prices change',
        'Only AD shifts right'],
    a: 0,
    why: 'People stopped spending (AD left) and businesses couldn’t produce normally because of lockdowns and supply-chain problems (SRAS left). Output fell sharply. Check how your textbook draws it on pp. 479-481.' },

  { id: 'q11', src: PE + ' Q11', concept: 'h-schools', see: 'schools',
    q: 'Keynesian economists believe that',
    o: ['the long run is more important than the short run.', 'savings is crucial to growth.', 'the market tends toward stability and full employment.', 'the economy needs help in moving back to full employment.', 'prices are flexible.'],
    a: 3,
    why: 'Keynesians think wages and prices are sticky, so after a drop in demand the economy can stay below full employment and needs government help. Options a, b, c and e are the classical view.' },

  { id: 'q13', src: PE + ' Q13', concept: 'h-schools', see: 'schools',
    q: 'Which of the following policy statements would a classical economist tend to support?',
    o: ['The government should be prepared to intervene when aggregate demand changes in any way.', 'The government should only intervene in the economy when aggregate demand decreases.', 'The government should only intervene in the economy when aggregate demand increases.', 'The government should allow the economy to adjust to changes in aggregate demand on its own, without interference.', 'The government should frequently change taxes and spending levels to manipulate the economy.'],
    a: 3,
    why: 'Classical economists believe flexible prices and wages bring the economy back to full employment on its own, so the government should let it adjust.' },

  { id: 'x-school1', src: EXTRA + ' (table 14.1)', concept: 'h-schools',
    q: 'Which statement belongs to the CLASSICAL view?',
    o: ['Prices and wages are flexible, so the economy returns to full employment on its own',
        'Prices and wages are sticky',
        'The government should boost AD during recessions',
        'The short run matters most',
        'The economy can stay below full employment for a long time'],
    a: 0,
    why: 'Classical: flexible prices and wages, the market tends toward full employment, the long run matters most, saving drives growth, government should not intervene. The other four are Keynesian.' },
  { id: 'x-school2', src: EXTRA + ' (table 14.1)', concept: 'h-schools',
    q: 'Classical economists focus on ________; Keynesian economists focus on ________.',
    o: ['the long run and saving; the short run and aggregate demand (spending)',
        'the short run; the long run',
        'aggregate demand; saving',
        'sticky prices; flexible prices',
        'government spending; the free market'],
    a: 0,
    why: 'From the Q11 options: classical economists say the long run matters more and savings is crucial to growth. Keynesians focus on the short run, where demand (spending) decides output and jobs.' }
];

/* ---------------------------------------------------------------------
   AD-AS SCENARIOS (Diagrams page)
   Each step sets three shifts: s = AD, t = SRAS, l = LRAS
   (positive = right, negative = left). Start = 0, 0, 0.
   --------------------------------------------------------------------- */
var SCENARIOS = [
  { id: 'ad-left', ch: 'ch13', title: 'Demand falls', sub: 'AD shifts left, then the economy fixes itself',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Start in long-run equilibrium: AD, SRAS and LRAS cross at one point. Output is at full employment and unemployment is at its natural rate.' },
      { s: -2, t: 0, l: 0, text: 'Something cuts spending at every price level: trading partners in recession buy fewer exports (Q7), the money supply falls (Q19), or the government spends less (Q33). <b>AD shifts left.</b>' },
      { s: -2, t: 0, l: 0, text: '<b>Short run:</b> the economy slides down SRAS. Real GDP falls below the LRAS level and the price level falls. Firms need fewer workers, so unemployment rises. This is a <b>contraction (recession)</b>.' },
      { s: -2, t: 2, l: 0, text: '<b>Long run:</b> with high unemployment, wages and other input prices fall. Producing gets cheaper, so <b>SRAS shifts right</b>.' },
      { s: -2, t: 2, l: 0, text: '<b>End:</b> output is back at the LRAS level (full employment). Only the price level is lower. In Q19’s figure, that is A → D in the short run, then C in the long run.' }
    ],
    checks: ['q7', 'q19', 'q33', 'q31', 'x-cycle'] },

  { id: 'ad-right', ch: 'ch13', title: 'Demand rises', sub: 'AD shifts right: a boom, then higher prices',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Start in long-run equilibrium.' },
      { s: 2, t: 0, l: 0, text: 'Spending rises at every price level: the dollar loses value so net exports rise (Q14), or taxes are cut and government spending increases (Q26). <b>AD shifts right.</b>' },
      { s: 2, t: 0, l: 0, text: '<b>Short run:</b> moving up SRAS, real GDP and the price level both rise. Output is above full employment, so unemployment falls below its natural rate: an <b>expansion</b>.' },
      { s: 2, t: -2, l: 0, text: '<b>Long run:</b> workers are scarce, so wages and input prices rise. <b>SRAS shifts left.</b>' },
      { s: 2, t: -2, l: 0, text: '<b>End:</b> output is back at the LRAS level, and the price level is higher.' }
    ],
    checks: ['q14', 'q26', 'q20', 'q32'] },

  { id: 'tariffs', ch: 'ch13', title: 'A temporary supply shock', sub: 'SRAS shifts left: tariffs raise costs',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Start in long-run equilibrium.' },
      { s: 0, t: -2, l: 0, text: 'Congress raises tariffs for 2 years. Intermediate goods that manufacturers need cost more, so producing costs more at every price level. <b>SRAS shifts left</b> (Q12). Costlier regulations do the same thing (Q6).' },
      { s: 0, t: -2, l: 0, text: '<b>Short run:</b> output falls and the price level rises at the same time. Unemployment rises.' },
      { s: 0, t: 0, l: 0, text: '<b>Long run:</b> with many workers unemployed, labor becomes cheaper. Lower wages cut costs, so <b>SRAS shifts back right</b>.' },
      { s: 0, t: 0, l: 0, text: '<b>End:</b> compared with the short-run point, the price level is lower and output is back at full employment (Q12’s answer).' }
    ],
    checks: ['q12', 'q6', 'q16'] },

  { id: 'expect', ch: 'ch13', title: 'Prices expected to rise', sub: 'Expectations move SRAS (Q36)',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Start in long-run equilibrium.' },
      { s: 0, t: -2, l: 0, text: 'Everyone expects the price level to rise in the future, so workers ask for higher wages and firms raise prices now. <b>SRAS shifts left.</b>' },
      { s: 0, t: -2, l: 0, text: '<b>Short run</b> (your answer key): output decreases and the price level increases.' },
      { s: 0, t: 0, l: 0, text: '<b>Long run</b> (your answer key): SRAS shifts back to the right. Output and prices are unchanged from where they started.' }
    ],
    checks: ['q36a', 'q36b'] },

  { id: 'war', ch: 'ch13', title: 'Capital destroyed', sub: 'LRAS and SRAS shift left (Q10)',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Start in long-run equilibrium.' },
      { s: 0, t: -3, l: -1.5, text: 'A long war destroys 30% of the capital stock. With fewer machines and buildings, the economy can produce less in the short run AND the long run. <b>LRAS and SRAS both shift left.</b>' },
      { s: 0, t: -3, l: -1.5, text: '<b>Result:</b> the price level rises and output falls. Nothing shifts back this time, because LRAS itself moved. It works in reverse too: more workers (immigration) or better technology shift LRAS right (Q4).' }
    ],
    checks: ['q10', 'q4', 'x-lras', 'x-sr'] },

  { id: 'sras-right', ch: 'ch13', title: 'Output up, prices down', sub: 'SRAS shifts right (Q23)',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Start in long-run equilibrium.' },
      { s: 0, t: 2, l: 0, text: 'Producing gets cheaper or easier, for example more workers join the labor force (Q6). <b>SRAS shifts right.</b>' },
      { s: 0, t: 2, l: 0, text: '<b>Result:</b> prices fall, output rises above full employment, and unemployment falls. That is exactly the pattern in Q23.' }
    ],
    checks: ['q23'] },

  { id: 'depression', ch: 'ch14', title: 'The Great Depression', sub: 'One huge drop in AD after another',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Late 1920s: the economy starts near long-run equilibrium.' },
      { s: -1, t: 0, l: 0, text: '1929: <b>the stock market crashes.</b> People’s wealth falls, so consumption drops. AD shifts left.' },
      { s: -2, t: 0, l: 0, text: '<b>Bank runs</b> collapse the banking system and the <b>money supply falls</b>. Interest rates rise and investment drops. AD shifts left again (Q30).' },
      { s: -3, t: 0, l: 0, text: 'A <b>trade war</b> (higher tariffs) cuts exports, and a <b>tax increase</b> cuts consumption. AD shifts left again (Q24).' },
      { s: -3, t: 0, l: 0, text: '<b>Result:</b> output collapsed and unemployment reached about 25%. It lasted far longer than any other U.S. recession (Q2).' }
    ],
    checks: ['q2', 'q24', 'q30'] },

  { id: 'recession', ch: 'ch14', title: 'The Great Recession', sub: 'Your answer key’s five events (Q34)',
    steps: [
      { s: 0, t: 0, l: 0, text: '2007: the economy starts near long-run equilibrium.' },
      { s: -1, t: 0, l: 0, text: '<b>Event 1:</b> real estate values fall → household wealth falls → AD shifts left.' },
      { s: -2, t: 0, l: 0, text: '<b>Event 3:</b> falling real estate values → mortgage-backed securities lose value → the loanable funds market breaks down → investment falls → AD shifts left.' },
      { s: -3, t: 0, l: 0, text: '<b>Event 5:</b> expected future income falls → consumption falls → AD shifts left.' },
      { s: -3, t: -1, l: -0.5, text: '<b>Events 2 and 4:</b> resources were used inefficiently, and the Dodd-Frank Act changed institutions → <b>LRAS and SRAS shift left</b>.' },
      { s: -3, t: -1, l: -0.5, text: '<b>Result:</b> output fell and unemployment rose to about 10% (Q22). The rise in unemployment was much greater and lasted longer than in other recessions since World War II (Q25).' }
    ],
    checks: ['q22', 'q25', 'q34a', 'q34b'] },

  { id: 'covid', ch: 'ch14', title: 'The Coronavirus recession', sub: 'Demand and supply drop at once',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Early 2020: the economy starts near long-run equilibrium.' },
      { s: -2.5, t: 0, l: 0, text: 'Lockdowns and fear of the virus: people stop going out and spending. <b>AD shifts left.</b>' },
      { s: -2.5, t: -1.5, l: 0, text: 'Workers can’t work and supply chains break down. <b>SRAS shifts left.</b>' },
      { s: -2.5, t: -1.5, l: 0, text: '<b>Result:</b> output fell very sharply and unemployment jumped to about 15% in April 2020, but the recession was very short. Check this against your textbook, pp. 479-481.' }
    ],
    checks: ['x-covid1', 'x-covid2'] },

  { id: 'schools', ch: 'ch14', title: 'Classical vs Keynesian', sub: 'Two answers to the same recession',
    steps: [
      { s: 0, t: 0, l: 0, text: 'Start in long-run equilibrium.' },
      { s: -2, t: 0, l: 0, text: 'AD falls and the economy drops into a recession: output below full employment, high unemployment.' },
      { s: -2, t: 2, l: 0, text: '<b>Classical view:</b> prices and wages are flexible. Wages fall quickly, SRAS shifts right, and the economy returns to full employment on its own. So the government should let it adjust (Q13).' },
      { s: -2, t: 0, l: 0, text: '<b>Keynesian view:</b> prices and wages are sticky, so the economy can stay stuck in this recession for a long time.' },
      { s: 0, t: 0, l: 0, text: '<b>Keynesian fix:</b> the government raises spending or cuts taxes, shifting AD back right. The economy needs help moving back to full employment (Q11).' }
    ],
    checks: ['q11', 'q13', 'x-school1', 'x-school2'] }
];

/* the "what shifts it" lists shown on the free-play diagram */
var SHIFTERS = {
  AD: ['Consumption: wealth (stock or home prices), taxes, expected future income',
       'Investment: interest rates from the money supply, business confidence, investment tax credits',
       'Government spending',
       'Net exports: exchange rate (a weaker dollar → more exports), trading partners’ incomes',
       'NOT the price level: a price-level change is a movement along AD'],
  SRAS: ['Input prices and wages', 'The expected price level', 'Regulations and taxes on producers', 'Labor, capital, natural resources and technology (these also move LRAS)'],
  LRAS: ['Labor (for example immigration)', 'Physical capital', 'Natural resources', 'Technology', 'Institutions (for example Dodd-Frank in your answer key)']
};

const questions = [
  {
    title: '发件人显示的是熟人的名字，怎样核实更可靠？',
    choices: ['看头像和署名是否熟悉', '核对完整地址，再用已有的联系方式确认', '直接回复这封邮件，询问是不是本人'],
    correct: 1,
    reason: '显示名称和头像可以仿冒，熟人的账号也可能被盗。用通讯录里已有的号码联系本人更可靠。'
  },
  {
    title: '邮件催你尽快登录账号，你会怎么做？',
    choices: ['自己打开官方应用，查看账号通知', '点击邮件里的按钮，看看网页是否眼熟', '确认网址以 https 开头就登录'],
    correct: 0,
    reason: '网页外观可以仿造，HTTPS 也不能证明网站身份符合预期。从可信入口登录可以避开邮件里的可疑链接。'
  },
  {
    title: '在可疑页面输入了密码，即使没有点提交，该怎么办？',
    choices: ['关闭页面就可以了', '等收到异常登录提醒再处理', '立即从可信设备改密，并退出其他设备'],
    correct: 2,
    reason: '输入的内容可能在提交前就已泄露。还要更换其他账号中重复使用的密码，并开启多因素认证。'
  }
];

const quiz = document.querySelector('dialog');
const start = document.querySelector('#start');
const progress = document.querySelector('#progress');
const question = document.querySelector('#question');
const answers = document.querySelector('#answers');
const feedback = document.querySelector('#feedback');
const next = document.querySelector('#next');
let index, score;

function showQuestion() {
  const current = questions[index];
  progress.textContent = `第 ${index + 1} 题 / 共 ${questions.length} 题`;
  question.textContent = current.title;
  answers.replaceChildren();
  feedback.textContent = '';
  next.hidden = true;
  current.choices.forEach((choice, i) => {
    const button = document.createElement('button');
    button.textContent = choice;
    button.addEventListener('click', () => {
      const right = i === current.correct;
      if (right) score++;
      for (const option of answers.children) option.disabled = true;
      if (!right) button.className = 'wrong';
      answers.children[current.correct].className = 'right';
      feedback.textContent = (right ? '答对了！' : '建议选择“' + current.choices[current.correct] + '”。') + current.reason;
      next.textContent = index + 1 === questions.length ? '查看结果' : '下一题';
      next.hidden = false;
      next.focus();
    });
    answers.append(button);
  });
  question.focus();
}

function restart() {
  index = 0;
  score = 0;
  showQuestion();
}

next.addEventListener('click', () => {
  if (index === questions.length) return restart();
  index++;
  if (index < questions.length) return showQuestion();
  progress.textContent = '自测完成';
  question.textContent = `共 ${questions.length} 题，答对 ${score} 题`;
  answers.replaceChildren();
  feedback.textContent = '记住，遇到陌生或紧急的要求，先暂停操作，换个可信渠道核实，再决定如何处理。';
  next.textContent = '再测一次';
  question.focus();
});

document.querySelector('#close').addEventListener('click', () => quiz.close());
start.addEventListener('click', () => {
  quiz.showModal();
  restart();
});
if (typeof quiz.showModal === 'function') start.hidden = false;

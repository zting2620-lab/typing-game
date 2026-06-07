// Speed Canyon 课文数据
// ============== 使用说明 ==============
// 想加新课文？在 window.PASSAGES 数组里加一项，格式如下：
//
//   { id: '你的唯一标识',
//     title: '显示在选课屏的标题',
//     text: '课文内容（建议 80-150 词，含标点和换行）' }
//
// 文本里可以保留：
//   - 大小写字母（按原样照打）
//   - 英文标点（,.!?;:'"-）
//   - 空格 / 换行
// 不需要标注拼音。
// ====================================

window.PASSAGES = [
  {
    id: 'sample-1-my-day',
    title: '示例 1 · A Day at School',
    source: '家庭学习占位文本',
    text: "Today is Monday. I wake up at seven o'clock and have breakfast with my family. " +
          "I go to school by bus. My favourite subject is science. " +
          "We learn about plants and animals. " +
          "At lunchtime, I eat rice and fish with my friends. " +
          "In the afternoon, we play football on the playground. " +
          "It is a happy day at school."
  },
  {
    id: 'sample-2-friend',
    title: '示例 2 · My Best Friend',
    source: '家庭学习占位文本',
    text: "Lily is my best friend. She is tall and has big brown eyes. " +
          "We sit at the same desk in the classroom. " +
          "Every morning, we walk to school together. " +
          "She likes reading books, and I like drawing pictures. " +
          "On Saturdays, we go to the library and read for two hours. " +
          "She always helps me with my maths homework. " +
          "I am very happy to have such a good friend."
  },
  {
    id: 'sample-3-seasons',
    title: '示例 3 · The Four Seasons',
    source: '家庭学习占位文本',
    text: "There are four seasons in a year. " +
          "Spring is warm. Flowers bloom and birds sing. " +
          "Summer is hot. We can swim in the pool and eat ice cream. " +
          "Autumn is cool. The leaves turn yellow and red, and fall to the ground. " +
          "Winter is cold. Sometimes it snows, and we make snowmen outside. " +
          "Every season is beautiful in its own way."
  }
];

/* Site data. The top navigation of every page and the research list (research/) are built from this file,
   so a new paper is added here once and appears everywhere.
   home:    personal homepage URL; while empty, the house icon stays hidden on every page.
   me:      name to highlight in author lists.
   papers:  first-author papers, newest first, shown with their teaser figure (thumb).
   collabs: co-authored papers, newest first, listed in citation style without figures.
   Each entry: title, authors, venue (full name; may be empty), venueShort (standard abbreviation, shown in bold),
   volume (optional), year, and optional links arxiv / page / code
   (page = project page path relative to the site root). Missing links are simply not shown. */
window.SITE = {
  home: '',
  me: 'Qilin Zhong',
  papers: [
    {
      id: 'afp',
      short: 'AFP',
      title: 'A Policy That Has Never Seen Its Robot: Action Fields for Visuomotor Imitation',
      authors: ['Qilin Zhong', 'Xuji Zhang', 'Zichen Zhang', 'Jian Di', 'Kun Li', 'Zerui Li', 'Wenjun Lv'],
      venue: 'arXiv preprint',
      year: 2026,
      arxiv: 'https://arxiv.org/abs/2612.01430',
      page: 'AFP/',
      thumb: 'AFP/media/thumb.png'
    }
  ],
  collabs: [
    {
      short: 'RecallFlow',
      title: 'RecallFlow: Episodic Memory as the Source Distribution of Generative Robot Policies',
      authors: ['Xuji Zhang', 'Qilin Zhong', 'Zichen Zhang', 'Wei Zhai', 'Jian Di', 'Kun Li', 'Yang Cao', 'Wenjun Lv'],
      venue: 'arXiv preprint',
      year: 2026,
      arxiv: 'https://arxiv.org/abs/2611.23731',
      page: 'https://xujizhang.github.io/RecallFlow/'
    }
  ]
};

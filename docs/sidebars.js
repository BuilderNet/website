module.exports = {
  docs: [
    {
      type: 'category',
      label: 'About BuilderNet',
      collapsed: false,
      items: [
        'what-is-buildernet',
        'how-to-participate',
        'roadmap',
      ],
    },
    {
      type: 'category',
      label: 'Send orderflow',
      collapsed: false,
      items: [
        'send-orderflow',
        'api',
        'refunds',
        'refunds-api',
        'faq-orderflow',
      ],
    },
    {
      type: 'category',
      label: 'Makers',
      collapsed: false,
      items: [
        'priority-updates',
        'priority-updates-api',
        'faq-makers',
      ],
    },
    {
      type: 'category',
      label: 'Takers',
      collapsed: false,
      items: [
        'propamm-trading',
        {
          type: 'category',
          label: 'JIT routing',
          collapsed: false,
          items: [
            'jit-routing',
            'jit-routing-integrate',
            'jit-routing-testing',
            'jit-routing-reference',
          ],
        },
        'faq-takers',
      ],
    },
    {
      type: 'category',
      label: 'Flashbox',
      collapsed: false,
      items: [
        'flashbox',
        'flashbox-setup',
        'flashbox-orderflow',
        'faq-flashbox',
      ],
    },
    {
      type: 'category',
      label: 'Information streams',
      collapsed: false,
      items: [
        'streams',
        'quote-stream',
        'mev-share-stream',
        'mev-share-transaction-stream',
      ],
    },
    {
      type: 'category',
      label: 'Network reference',
      collapsed: false,
      items: [
        'public-identity',
        'open-source',
        'resources',
        // 'contribute',
      ],
    },
  ],
};

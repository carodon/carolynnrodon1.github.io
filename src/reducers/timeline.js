// Initialize timeline posts
let initTimeline = [
  {
    type: 'form',
    entry:
      'Waiting on approval from Jane (CEO) on SaaS approved vendor agreement, aiming for December 31, 2020 close date.',
    key: '1',
  },
  {
    type: 'mail',
    entry: 'Sent follow up email to re-engage.',
    key: '2',
  },
  {
    type: 'phone',
    entry: 'Had a phone conversation discussing next steps.',
    key: '3',
  },
  {
    type: 'tool',
    entry:
      'Had a troubleshooting conversation with David, Sales Engineer. Resolved.',
    key: '4',
  },
  {
    type: 'check-circle-o',
    entry: 'Demo Complete.',
    key: '5',
  },
  {
    type: 'calendar',
    entry: 'Demo Scheduled November 15, 2020.',
    key: '6',
  },
];

// Needed to append
let timeline_key = 6;

// Readable activity names for each timeline icon, sent with the Pendo Track Event
const activityTypes = {
  form: 'New Note',
  mail: 'Email',
  phone: 'Call',
  tool: 'Log Activity',
  'check-circle-o': 'Create Task',
  calendar: 'Schedule',
};

// Pendo Track Event: a new entry was added to the top of the record timeline.
// Tracking must never break the reducer, so failures are swallowed.
const trackTimelineEntryAdded = (action, timelineLength) => {
  if (!window.pendo || typeof window.pendo.track !== 'function') {
    return;
  }
  try {
    window.pendo.track('Timeline entry added', {
      activity_type: activityTypes[action.icon] || 'Unknown',
      record_type: window.location.pathname.split('/')[1] || 'unknown',
      entry_length: (action.entry || '').length,
      timeline_length: timelineLength,
    });
  } catch (e) {
    // Ignore tracking errors
  }
};

const TimelineReducer = (
  state = {
    // Initialize state
    inputValue: '',
    timelinePosts: initTimeline,
  },
  action
) => {
  switch (action.type) {
    case 'UPDATE_DETAILS_INPUT_VALUE':
      return Object.assign({}, state, {
        // Change input based off change in textarea input
        inputValue: action.text,
      });
    case 'ADD_POST_TO_TIMELINE':
      // Add to key
      timeline_key++;

      trackTimelineEntryAdded(action, state.timelinePosts.length + 1);

      return Object.assign({}, state, {
        // Append to timeline post, but in the front not the end so display shows newest
        // at top
        timelinePosts: [
          {
            type: action.icon,
            entry: action.entry,
            key: timeline_key,
          },
          ...state.timelinePosts,
        ],

        // Clear textarea
        inputValue: '',
      });
    default:
      return state;
  }
};

export default TimelineReducer;

// Quiz questions: ten for each level, for each role. Answers come from the narration of the videos.
// [question, [right answer, wrong, wrong], why, chapter that explains it]. The page shuffles the answers. The guide comes from LV.
const CK = {
  admin: [[
    ['What gives someone a dashboard and team reports?', ['Someone reports to them', 'They are the leader of a team', 'They have the guest role'], 'A person becomes a manager as soon as someone reports to them.', 5],
    ['Which role suits most people, including managers?', ['Employee', 'Admin', 'Guest'], 'Keep admin for the small group who run Everperform, because admins see everyone\'s data.', 5],
    ['A contractor should only take part in pulses. Which role do you give them?', ['Pulses', 'Guest', 'Measures only'], 'The pulses role is for someone who only takes part in pulses.', 5],
    ['Someone who left has come back. What should you do?', ['Restore them from the deleted tab', 'Invite them again with a new email address', 'Create a second account'], 'Restoring brings back their teams and their place on your pulses.', 5],
    ['A senior manager needs reports for their whole reporting line. What do you turn on?', ['All reports access', 'Single sign-on', 'Send invite to user'], 'They then see their whole reporting line, not just their direct reports.', 5],
    ['Someone will be away for three weeks. How do you stop their pulses?', ['Log their leave', 'Delete them for now', 'Remove them from their team'], 'Everperform stops asking them, and their absence doesn\'t pull down your participation.', 7],
    ['What decides who sees whose results?', ['Managers and direct reports', 'Teams and the people who lead them', 'Job titles'], 'Teams are for grouping. Visibility follows your reporting lines.', 8],
    ['You delete a team. What happens to the people in it?', ['They stay in your organisation', 'They are deleted with the team', 'They move to the invited tab until they confirm'], 'Deleting a team only removes the group. It can\'t be restored, so check first.', 8],
    ['Where can you check all your reporting lines at a glance?', ['Chart', 'Audit trail', 'Notifications'], 'Chart draws your structure as a picture.', 9],
    ['Your organisation\'s time zone needs to change. How?', ['Ask us in the help chat', 'Change it in details', 'Change it in your profile'], 'It decides when your pulses send, so we change it for you.', 4]
  ], [
    ['Where do you schedule pulses and smart alerts?', ['Automation', 'Reports', 'Register'], 'Automation holds everything Everperform runs for you.', 11],
    ['A pulse is already open and you select send now. What happens?', ['People who haven\'t answered get a reminder', 'Everyone gets a new copy and has to start again', 'The pulse closes early'], 'Send now only starts a new pulse when none is open.', 12],
    ['You change the start date of a live pulse. What happens?', ['The series restarts from the new date', 'Only the next pulse moves, and the rest stay', 'Past results are deleted'], 'Changing the date or time restarts the series.', 12],
    ['Someone\'s score drops sharply but still looks fine. Which signal mode catches it?', ['Variance', 'Signal', 'Cadence'], 'Variance fires when a number moves sharply from one check to the next.', 13],
    ['Auto-create tickets is on. Who gets the ticket for a signal?', ['The person\'s manager', 'The person themselves', 'Every admin in the organisation'], 'It goes to their manager, so someone owns the follow-up.', 13],
    ['A new manager joined after you saved who gets the pulse digest. What do you do?', ['Add them to the list', 'Nothing, they are added for you', 'Schedule the pulse again'], 'A saved list is fixed, so revisit it when your structure changes.', 16],
    ['Which number tells you how far to trust the results?', ['Participation', 'The number of tickets', 'The number of teams'], 'The more people who respond, the more you can trust everything else.', 18],
    ['A pulse has an overall score of 65. What does that mean?', ['High risk', 'Moderate risk', 'Low risk'], 'Below 70 is high risk, 70 to 79 is moderate, and 80 or above is low.', 20],
    ['One column of the heatmap is red. What does it point to?', ['An issue across the organisation', 'One person who needs support', 'Missing answers'], 'A red column is an area many people score low. A red row is one person.', 20],
    ['A ticket needs senior attention. What do you tick?', ['Escalated', 'Responsible', 'Informed'], 'That sends the escalation email you set up in notifications.', 23]
  ], [
    ['What does the review period set?', ['The dates each conversation covers', 'How long people have to finish', 'How often the review runs'], 'Reports, measures and Elli\'s insights all use this range.', 3],
    ['How many days do people have to finish, unless you change it?', ['14', '7', '30'], 'Closes in is 14 days by default.', 3],
    ['You change a question in the set. What about conversations already sent?', ['They keep their questions', 'They update straight away', 'They close'], 'Changes apply to future cycles.', 4],
    ['A review is partially confidential. Who can read the employee\'s answers?', ['The manager and admins', 'Only admins', 'Nobody, until both sides submit'], 'They can read them as they are saved. The employee doesn\'t see the manager\'s.', 5],
    ['Both sides should read each other\'s saved answers as they go. Which setting?', ['Transparent', 'Fully confidential', 'Partially confidential'], 'Transparent is open both ways, even before anyone submits.', 5],
    ['A manager wants to change feedback they have submitted. What has to be on?', ['Enable resubmission', 'Overall score', 'Weekly progress summary'], 'With it on, admins and managers can reopen a response.', 5],
    ['What do we call a goal that is linked to a measure?', ['A target goal', 'A conversation goal', 'An action'], 'A target goal uses the person\'s own KPI. A conversation goal is a written aim.', 6],
    ['You select send now twice in the same period. What happens?', ['You choose what happens to the first tickets', 'The first tickets are always deleted for you', 'Nothing is sent'], 'You can delete them, archive them, or keep both.', 7],
    ['What starts a trigger-based manager conversation?', ['A person\'s measures match your criteria', 'Their manager asks an admin to start one', 'A new pulse opens'], 'Everyone in scope is checked, and a conversation starts for each match.', 9],
    ['You deactivate a schedule. What about conversations already sent?', ['They stay open', 'They close', 'They are deleted'], 'Deactivating only stops new ones.', 11]
  ]],
  manager: [[
    ['Whose results does your dashboard show?', ['The people who report to you', 'Only your own', 'Everyone in your organisation'], 'It is about your team, not your own results.', 3],
    ['You want your dashboard to cover the last six months. Where do you change that?', ['In dates, on the left', 'In your inbox', 'In settings'], 'Dates sets the period. The default is the last three months.', 3],
    ['You\'re not sure what a card is showing. What is quickest?', ['Select the tooltip beside its title', 'Export the report and read it there', 'Ask your team'], 'The tooltip says what the card shows and which dates it covers.', 3],
    ['Several signals are waiting on your dashboard. Which do you start with?', ['The critical ones', 'The newest ones', 'The oldest ones'], 'A signal means someone may be at risk, so critical comes first.', 3],
    ['A recommendation says ticket created. What does that tell you?', ['It is already being handled', 'It has been closed', 'It needs your approval'], 'Someone has already raised a ticket for it.', 3],
    ['Someone is under high scores. What do those scores reflect?', ['How they rate their experience at work', 'How well they perform against their targets', 'How many hours they work'], 'Pulse scores are about experience at work, not performance.', 3],
    ['Who is listed under needs attention?', ['People whose last two pulses scored 60 percent or below', 'People who missed their last two pulses', 'People with tickets that are overdue by two weeks'], 'Plan a check-in with these people first.', 3],
    ['A pulse has just closed. What gives you the results without signing in?', ['The pulse digest', 'The scorecard', 'The heatmap'], 'Everperform emails you a digest when a pulse closes.', 4],
    ['What does the response rate tell you?', ['How much of your team is reflected', 'How happy your team is with their work', 'How quickly people answered'], 'The more people who respond, the more you can trust the results.', 4],
    ['What is the overall score?', ['The average of every answer', 'The number of people who answered', 'Your own score'], 'It is out of 100, with a risk level beside it.', 4]
  ], [
    ['A pulse has an overall score of 82. What does that mean?', ['Low risk', 'Moderate risk', 'High risk'], '80 or above is low risk, 70 to 79 is moderate, and below 70 is high.', 5],
    ['A recommendation needs doing. How do you keep track of it?', ['Select action, which creates a ticket', 'Reply to the digest email with your plan', 'Download the report'], 'Once it is a ticket, you can follow it through to the end.', 5],
    ['What sits behind each name in who to talk to?', ['Their scores and comments', 'Their job title', 'A colleague\'s opinion'], 'Use them to prepare, then go in curious and supportive.', 6],
    ['One person\'s row is red in the heatmap. What does it point to?', ['That person may need support', 'The whole team has an issue', 'They were on leave'], 'A red row is one person. A red column is a team-wide issue.', 7],
    ['How do you see whether your actions are working?', ['Turn on change versus previous', 'Filter the heatmap to one team', 'Save the heatmap as a PDF each month'], 'It shows how each score has moved since the last pulse.', 7],
    ['You want to see your team over time, not just one pulse. Which report?', ['Experience heatmap', 'The pulse digest', 'Responses'], 'Each cell is the average across every pulse in your dates.', 8],
    ['You read someone\'s answers before a one to one. How should you treat them?', ['Keep them confidential', 'Share them with the team', 'Forward them to a colleague'], 'They are shared with you so that you can support your team.', 9],
    ['Who can see your chat with Elli on a ticket?', ['Only you', 'Everyone on the ticket', 'Your whole team'], 'Your chat is private, so use it to prepare.', 11],
    ['Someone\'s score variance is negative. What does that mean?', ['Their score dropped', 'They missed their target', 'Their data is missing'], 'Positive means it improved, and negative means it dropped.', 12],
    ['You\'ve checked a signal and no action is needed. What do you select?', ['Dismiss', 'Create ticket', 'Link to ticket'], 'Dismiss clears it and moves it to archived.', 13]
  ], [
    ['Who answers first in every conversation?', ['Your team member', 'You', 'Your administrator'], 'They answer first, then you prepare with Elli and add your feedback.', 1],
    ['A review says awaiting manager feedback. What does that mean?', ['It is your turn', 'Your team member is still answering', 'You have both submitted'], 'Your team member has submitted, so now you add your side.', 2],
    ['You want to prepare for a conversation. Where do you look first?', ['Elli insights on the ticket', 'The audit trail in settings', 'Your own results in the scorecard'], 'It summarises the person\'s results and suggests talking points.', 3],
    ['A review is transparent. Who can read your feedback while it is still a draft?', ['Your team member', 'The whole team', 'Nobody'], 'You can each read the other\'s saved answers as you go.', 5],
    ['Elli writes a draft for you. When does it become your answer?', ['When you select use as my answer', 'As soon as it is written', 'When your team member submits theirs'], 'Then edit it in your own words.', 6],
    ['You want both sets of answers side by side before you submit. What do you select?', ['Compare', 'Download CSV', 'Reopen'], 'Compare shows your team member\'s answers next to yours.', 6],
    ['You need to change feedback you have submitted. What do you select?', ['Reopen', 'Regenerate', 'Dismiss'], 'Your answers are kept, and the conversation goes back a stage.', 7],
    ['When is a goal from a review due, unless you bring it forward?', ['The day before the next conversation', 'At the end of your financial year', '30 days after you add the goal to the ticket'], 'That way it is ready to talk about next time.', 10],
    ['You want to set up a review for one person. What do you choose under scope?', ['Individuals', 'Direct reports', 'All reports'], 'Direct reports reaches everyone who reports to you. Individuals lets you pick.', 12],
    ['You select send now twice in the same period. What happens?', ['You choose what happens to the first tickets', 'The first tickets are always deleted for you', 'Nothing is sent'], 'You can delete them, archive them, or keep both.', 12]
  ]],
  employee: [[
    ['Do you need to sign in to answer a pulse?', ['No, the link opens it', 'Yes, every time', 'Only the first time'], 'Select get started in the email and it opens in your browser.', 2],
    ['A colleague asks for your pulse link. What do you do?', ['Don\'t share it, it is just for you', 'Forward the email', 'Share it in the team chat'], 'Each person gets their own link.', 2],
    ['A pulse question doesn\'t apply to you. What do you do?', ['Tick not applicable', 'Guess', 'Close the pulse'], 'Not applicable keeps your answers accurate.', 2],
    ['Do you have to add comments?', ['No, they are optional', 'Yes, on every question', 'Yes, on low ratings'], 'They help explain your rating, but it is up to you.', 2],
    ['You are on leave the whole time a pulse is open. What happens?', ['You aren\'t sent it', 'You answer it when you are back', 'Your manager answers for you'], 'You won\'t get reminders either.', 2],
    ['What arrives straight after you submit?', ['A thank you email with your answers', 'Your manager\'s feedback on your answers', 'Your team\'s results'], 'It is your own record of the pulse.', 3],
    ['How is your team shown in your pulse digest?', ['As a group', 'Person by person', 'It isn\'t shown'], 'It is never linked to anyone\'s individual answers.', 4],
    ['What does your check-in journey show?', ['Your score from one pulse to the next', 'Your leave, and when you are back', 'Tickets shared by you and your manager'], 'It helps you see how things change over time.', 4],
    ['You forgot your password. What do you do?', ['Select reset on the sign-in page', 'Create a new account', 'Wait for the next pulse'], 'Everperform emails you a link to set a new one.', 5],
    ['Where do you land after you sign in?', ['Your inbox', 'Your reports', 'Your settings'], 'Reports, create new, settings and your profile are in the menu on the left.', 6]
  ], [
    ['One of your measures is green. What does that mean?', ['You are on or above target', 'You are below target', 'It has no target'], 'Green is on or above, and red is below.', 7],
    ['You want to see a different period. Where do you change it?', ['The dates on the left', 'Your settings', 'Your inbox'], 'The tabs at the top switch between daily, weekly, monthly and yearly.', 7],
    ['You don\'t see any measures. What is the likely reason?', ['Your organisation doesn\'t use timesheets', 'You missed one or more of your recent pulses', 'Your account has a problem'], 'Measures come from timesheet data. Nothing is wrong with your account.', 7],
    ['Where do your wellbeing, safety and performance scores come from?', ['Your pulse responses', 'Your manager\'s ratings', 'Your timesheets'], 'They are based on what you answered yourself.', 7],
    ['What does rater participation show?', ['How much of your pulses you completed', 'How many hours you worked', 'How many tickets you closed'], 'It is the first column in your scorecard.', 7],
    ['Which of these people can see your scorecard?', ['Your manager', 'Your teammates', 'Everyone in your organisation'], 'Managers see results for the people who report to them.', 7],
    ['You\'re not sure what a column means. What is quickest?', ['Select the tooltip beside its heading', 'Export the report', 'Ask a colleague'], 'You can also ask Coach, at the bottom right.', 7],
    ['You add a comment to a ticket. Who hears about it?', ['The people on the ticket', 'Everyone in your organisation', 'Nobody'], 'They are notified by email.', 8],
    ['You want to raise something. Where do you start?', ['Create new', 'Reports', 'Your pulse digest'], 'Type a short summary, choose the type, and press enter.', 9],
    ['Who can see a ticket you raise?', ['Your manager and your admins', 'Everyone in your organisation', 'Only you'], 'Your organisation\'s Everperform admins can see it too.', 9]
  ], [
    ['A review says awaiting employee response. What does that mean?', ['It is your turn', 'It is your manager\'s turn', 'It is complete'], 'The due date is next to it.', 2],
    ['What happens to a conversation that isn\'t finished by its due date?', ['It closes on its own', 'It stays open', 'Your manager answers for you'], 'So answer in good time.', 2],
    ['Can your manager read your answers before you submit?', ['It depends on the privacy setting', 'Never', 'Always'], 'The note at the top of your review tells you who can read them.', 3],
    ['Elli drafts an answer for you. When does it become yours?', ['When you choose to use it', 'As soon as it is written', 'When your manager approves it'], 'Until then it is only a suggestion.', 4],
    ['You submitted a review and spotted a mistake. What now?', ['Ask your manager or an admin to reopen it', 'Edit it yourself, then select submit again', 'Start a new review for the same period'], 'You can\'t edit after you submit, but they can reopen it.', 5],
    ['What is a development review about?', ['The skills you want to build', 'What went wrong last quarter', 'Your timesheets'], 'It looks ahead. A performance review looks back.', 6],
    ['A manager conversation has started. Is it a warning?', ['No, it is a good time to talk', 'Yes, a first warning', 'Yes, a final warning'], 'Recognition conversations start when you are doing well.', 7],
    ['A goal has three actions. When does it complete?', ['When the last action is ticked', 'On its due date', 'When you add a status'], 'The goal shows how many actions are done.', 8],
    ['You want to set a goal, but there is no review open. What do you do?', ['Select create new, then goal', 'Wait for the next review', 'Ask an admin to add it'], 'You can set your own goals at any time.', 9],
    ['You want to see your answers next to your manager\'s. What do you select?', ['Compare', 'Updates', 'Mark complete'], 'It shows both sides, question by question.', 10]
  ]]
};

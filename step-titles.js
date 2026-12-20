// The DSA steps follow the code in both languages. Headings describe the decision each group makes.
const stepTitles = `
1 Pick a starting value|Read each number|Compare and update|Return the winner
2 Reserve two places|Read the next number|Move the winner down|Reject ties|Report second place
3 Locate both ends|Check for a pair|Swap without losing a value|Move inward|Return the reversed row
4 Begin at the second item|Look for a drop|Confirm the order
5 Choose a write position|Read the next item|Check for a new value|Keep one copy|Count the saved values
6 Start a write position|Keep the nonzero values|Fill the remaining slots|Return the same array
7 Protect the first value|Shift the rest left|Fill the last slot
8 Remove whole turns|Protect the input|Wrap around the end|Read the new order
9 Add the full range|Subtract what is present|Keep the difference
10 Start with a neutral value|Cancel equal pairs|Read the remaining value
11 Keep two counts|Extend or restart|Save the longest run|Return the record
12 Store earlier positions|Find the missing partner|Check for a match first|Remember this number|Handle a missing pair
13 Set the starting price|Track the lowest price|Compare possible profits|Choose the best sale
14 Start with no votes|Choose a candidate|Add or cancel a vote|Use the majority guarantee
15 Count each value|Choose the next slot|Write each copy|Return the ordered row
16 Collect the letters|Read from the end|Join the result
17 Pair the ends|Test the two letters|Accept a full match
18 Count the first word|Subtract the second word|Check every remaining count
19 Count the letters|Find the first single letter|Handle a missing match
20 Keep a set and a result|Collect new letters once|Rebuild the text
21 Choose a possible prefix|Shorten it when needed|Keep the shared part
22 Read the original text|Remove noise and match case|Compare the two directions
23 Split into words|Reverse the word order|Join with one space
24 Set the left boundary|Read the next position|Jump past the repeat|Update the record
25 Find the first run|Look for its end|Write the character and count|Begin the next run
26 Remember earlier values|Detect a repeat|Finish a clean scan
27 Save the first group|Use each match once|Return the shared values
28 Start two readers|Choose the smaller value|Skip repeated output
29 Make a counter table|Update one key|Return every count
30 Prepare two lookups|Check the third array|Report common values
31 Include the empty prefix|Extend the sum|Count matching starts|Save the new total
32 Make neighbours easy to find|Skip the middle of runs|Count from the start|Compare run lengths
33 Try the widest pair|Check the sum|Move the correct end|Handle an empty search
34 Check for an empty input|Keep the first item|Write the next distinct value|Turn the position into a count
35 Mark the ends|Fill from the right|Compare distances from zero|Return sorted squares
36 Put values in order|Fix one value|Search for its partners|Keep a unique triple|Adjust the two ends
37 Start wide|Measure the capacity|Replace the shorter wall|Keep the record
38 Mark the unknown region|Send a two right|Deal with zero or one|Check the finished row
39 Add the first window|Slide one place|Keep the greatest sum
40 Add four values|Update the sum|Divide the best total
41 Track the current letters|Remove up to the repeat|Add the new letter|Keep the greatest length
42 Remember letter counts|Grow the group|Check the edit budget|Measure the valid length
43 Mark the missing answer|Add on the right|Shrink from the left|Check for a valid group
44 Set the vowel rule|Count the new letter|Remove the old letter|Keep the highest count
45 Count the pattern|Move a fixed window|Compare the counts
46 Set the search limits|Test the middle|Remove half the choices|Handle an absent target
47 Include the final gap|Keep possible positions|Return the insertion point
48 Find the first match|Find the gap after the last|Convert gaps to indices
49 Test the middle|Identify the sorted half|Keep the possible side
50 Keep one candidate|Look for the drop|Read the minimum
51 Choose a safe middle|Follow the upward slope|Return the peak position
52 Set the possible roots|Compare the square|Read the last valid guess
53 Bound the speed|Count whole hours|Check the deadline|Return the lowest speed
54 Fix the end of each pass|Look at neighbours|Swap a reversed pair|Finish the last pass
55 Reserve the next slot|Find the smallest remaining item|Make one swap
56 Save the next item|Slide larger items right|Fill the gap
57 Stop at a single item|Split and sort each half|Track both fronts|Merge in order
58 Sort by start time|Check for overlap|Extend the last block|Return the groups
59 Start an output list|Copy earlier intervals|Absorb overlaps|Append the rest
60 Begin in the top right|Stop at a match|Remove one row or column
61 Prepare the new shape|Choose a column|Turn it into a row|Return the new grid
62 Choose a side length|Swap across the diagonal|Reverse each row
63 Mark the four edges|Cross the top|Move down the right|Cross the bottom|Climb the left side
64 Prepare row and column marks|Find the original zeroes|Apply the marks
65 Find the row width|Convert a position into a cell|Narrow the search
66 Stop at zero|Multiply on the way back
67 Remember smaller answers|Stop at the first two terms|Add the earlier terms|Ask for the requested term
68 Handle negative powers|Save the unpaired factor|Square and halve
69 Keep the empty subset|Remember the earlier size|Extend each choice|Collect every subset
70 Track open and closed pairs|Try an opening|Allow a safe closing|Start with an empty string
71 Check the remaining target|Choose candidates in order|Choose, explore and undo|Start the search
72 Choose the next position|Try each remaining value|Explore and restore|Start at position zero
73 Start a reversed chain|Save the link before turning it|Advance both references|Return the new head
74 Start two pointers together|Move at different speeds|Read the middle node
75 Check for a safe next move|Move at two speeds|Check for the same node|Detect a normal end
76 Create a temporary head|Take the smaller node|Extend the tail|Skip the extra head
77 Add a temporary first node|Create a fixed gap|Move both together|Bypass the target
78 Set up a sum and a carry|Add available digits|Separate the ones and tens|Keep the final carry
79 Start one pointer on each list|Switch to the other list|Find the shared node
80 Track expected closings|Remember a matching symbol|Check the latest opening|Check for leftovers
81 Start an empty queue|Move older items behind the new one|Take the newest value
82 Prepare two stacks|Separate additions from removals|Reverse only when needed|Take the oldest value
83 Store unanswered numbers|Resolve smaller numbers|Save the new value|Look up each answer
84 Start two histories|Keep the minimum at each depth|Remove both top entries|Read the current minimum
85 Mark unanswered days|Look for warmer days|Calculate each wait|Remember today
86 Read one token|Store a number|Restore operand order|Calculate the result|Save it for the next operation
87 Stop at an empty branch|Measure each side|Include the current node
88 Handle an empty child|Preserve the left branch|Exchange both sides
89 Visit a real node|Finish the left subtree|Record the node and visit right|Collect the whole order
90 Check for a node|Record the arrival|Record after both children|Keep both orders
91 Put the root in line|Freeze the level size|Add the next level|Save one row
92 Carry the allowed range|Test both limits|Tighten the child ranges|Begin with no restrictions
93 Keep a shared record|Measure child heights|Count the path through this node|Send one branch upward
94 Sort needs and sizes|Track the next child|Try the smallest cookie|Count satisfied children
95 Start at zero|Check the next position|Extend the reachable range|Confirm the entire route
96 Start two balances|Add the net fuel|Restart after a shortfall|Check the whole trip
97 Set two base counts|Start at stair two|Shift both counts|Read the final count
98 Remember two earlier totals|Calculate the take option|Compare taking and skipping|Return the highest sum
99 Start with an actual value|Start again or extend|Keep the best ending so far
100 Mark unknown amounts|Set the zero case|Build smaller amounts first|Try each last coin|Check whether the target is reachable
101 Track both walls|Fill from the left|Fill from the right|Add the collected water
102 Keep candidate positions|Remove expired positions|Drop weaker candidates|Read the front of the queue|Return the window maxima
103 Add a starting boundary|Include a final short bar|Close taller bars|Calculate width and area|Save the new position
104 Count the missing letters|Add a right-hand letter|Save a valid window|Return a left-hand letter|Recover the shortest match
105 Give each child one|Respect the left neighbour|Respect the right neighbour|Count the candies
106 Choose the next row|Check columns and diagonals|Place, explore and undo|Start with an empty board
107 Choose the shorter array|Balance the two cuts|Read the four neighbours|Repair a crossed boundary|Read the middle
108 Set a starting boundary|Match opening positions|Reset an invalid boundary|Measure the valid stretch
109 Choose each position|Check for a safe move|Move a value home|Find the first mismatch
110 Share one best score|Discard negative branches|Join two branches here|Send back only one branch
111 Make a table of shorter matches|Include the empty string|Choose what the star means|Match one symbol|Check the whole pattern
112 Add boundary balloons|Begin with the shortest gaps|Choose the final balloon|Combine the two smaller gaps|Read the complete score
`.trim().split('\n').reduce((all,row)=>{
  const space=row.indexOf(' ')
  all[row.slice(0,space)]=row.slice(space+1).split('|')
  return all
},{})

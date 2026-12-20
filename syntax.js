// Read syntax only from the lines being discussed. Text inside literals is data.
const notation = {
  python: [
    [/@dataclass/,'@dataclass', 'Use the declared fields to build the class initializer and other common methods. frozen=True blocks normal changes to fields after creation.'],
    [/@logged/,'@logged', 'Apply logged to the function below. Calling the same name will now run the wrapped version.'],
    [/^\s*\w+: int\s*$/m,': int', 'This field is intended to hold a whole number. The annotation describes the type, without converting the value.'],
    [/\bdef\b/, 'def', 'Define a function. The names in parentheses receive values when someone calls it. The indented lines are its instructions.'],
    [/\bfor\b.*\benumerate\(/,'enumerate', 'Give the loop both the position and the item. Counting positions starts at 0.'],
    [/\bfor\b.*\brange\(/,'range', 'Generate whole numbers. The start defaults to 0 and the stop value is left out. A third argument gives the step size.'],
    [/\bfor\b.+\bin\b/,'for … in', 'Take one item at a time from the collection on the right. The names after for hold the current item.'],
    [/\bwhile\b/,'while', 'Test the condition before each turn. Repeat the indented instructions while the test succeeds.'],
    [/\belif\b/,'elif', 'Try this second test only if the earlier tests failed.'],
    [/\bif\b.+\belse\b/, 'if … else', 'Choose the expression before if when the test succeeds. Otherwise choose the expression after else.'],
    [/\bif\b.*:/,'if', 'Run the indented statements only when the test succeeds. Zero, None and empty collections count as false.'],
    [/\belse:/,'else', 'Run this block when the earlier conditions fail.'],
    [/\*\*/,'**', 'Raise the number on the left to a power. For example, 3 ** 2 means 3 × 3, which gives 9.'],
    [/\bprint\(\*/,'print(*…)', 'Pass the items to print separately. They appear with spaces between them.'],
    [/\/\/=/,'//=', 'Divide, round down to a whole quotient and store it back in the same place.'],
    [/\/\//,'//', 'Divide and round down. This gives a whole-number quotient for integer inputs.'],
    [/\[::\s*-1\]/,'[::-1]', 'Read from the end in steps of one going backwards. This makes a reversed copy.'],
    [/\[\s*-\d+\]/,'Negative index', 'Count back from the end. Index −1 is the final item and −2 is the one before it.'],
    [/\[[^\]]*:[^\]]*\]/,'[start:stop]', 'Make a slice. Include start and leave out stop. An omitted end extends to that edge of the sequence.'],
    [/\b[a-z_]\w*(?:\[[^\]]+\])?,\s*\w+(?:\[[^\]]+\])?\s*=(?!=)/,'Unpacking', 'Compute all values on the right first, then assign them to the targets on the left in order.'],
    [/\bCounter\(/,'Counter', 'Store how often each item appears. Reading a missing count gives zero.'],
    [/\bdeque\(/,'deque', 'Make a queue with fast insertions and removals at either end.'],
    [/\b(len)\(/,'len(…)', 'Count the items. For a nonempty sequence, the final index is one less than this count.'],
    [/\bset\(/,'set(…)', 'Build a collection of unique items so we can check membership quickly.'],
    [/\blist\[T\]/,'list[T]', 'A hint for the type checker. The items in the list have the type represented by T.'],
    [/=\s*\{\}/,'{}', 'Create an empty dictionary. Later each key can point to a value.'],
    [/=\s*\[\]/,'[]', 'Start with an empty list. More items can be added as the program runs.'],
    [/\b[a-z_]\w*\.get\(/,'.get(key, default)', 'Look up the key. If it is missing, use the default without inserting a new entry.'],
    [/\.add\(/,'.add(…)', 'Put one item into a set. Adding the same item again leaves the set unchanged.'],
    [/\.remove\(/,'.remove(…)', 'Take the named item out of the set. The item must be present before we remove it.'],
    [/\.reverse\(/,'.reverse()', 'Reverse the order in the same list. No new list is returned.'],
    [/\.sort\(/,'.sort()', 'Rearrange the same list in ascending order by default. A key can choose which part to compare.'],
    [/\.split\(/,'.split()', 'Separate a string into words. Without an argument, spaces, tabs and line breaks act as separators.'],
    [/\.insert\(/,'.insert(i, value)', 'Put the new value at position i. Items from that position onward move one place to the right.'],
    [/\.write_text\(/,'.write_text(…)', 'Write text to the given path, replacing any previous contents. The encoding tells Python how to store the characters.'],
    [/\.read_text\(/,'.read_text(…)', 'Open the file, read its contents as one string and close the file.'],
    [/\basyncio\.run\(/,'asyncio.run(…)', 'Start the event loop, let the supplied task run until it finishes and then close the loop.'],
    [/\bheapq\.heapify\(/,'heapq.heapify(…)', 'Rearrange this list so that the smallest item is at index 0. The rest need only follow the heap rule.'],
    [/\bheapq\.heappop\(/,'heapq.heappop(…)', 'Remove and return the smallest item. Repair the heap so its next smallest item moves to the front.'],
    [/\.result\(/,'.result()', 'Wait for this task to finish, then receive its result or the exception it raised.'],
    [/\.popleft\(/,'.popleft()', 'Remove and return the item at the left end.'],
    [/\.pop\(/,'.pop(…)', 'Remove and return one item. A list uses the given position or, if none is given, its last position.'],
    [/\.append\(/,'.append(…)', 'Attach one item to the end of this collection. The collection itself changes.'],
    [/\.copy\(/,'.copy()', 'Make a new outer container. Later insertions or removals in the original do not affect this copy.'],
    [/\.join\(/,'.join(…)', 'Combine the pieces of text with the string before the dot as the separator.'],
    [/\b(?:not )?in\b(?!\s*range)/,'in', 'Check for an item. In a dictionary the check is on keys. In a loop header it identifies the sequence to visit.'],
    [/\b(?:and|or)\b/,'and / or', 'and needs both tests. or needs at least one. The second test is skipped if the first already decides the result.'],
    [/\bis (?:not )?/,'is', 'Test whether two names refer to the very same object. Use is not for the opposite check.'],
    [/\bnot\b/,'not', 'Reverse the truth of a test. An empty container makes “not container” true.'],
    [/\bNone\b/,'None', 'A special value for an absent result or a missing link. It is different from the number 0.'],
    [/\bnonlocal\b/,'nonlocal', 'Update the name in an enclosing function so several calls can share the same record.'],
    [/@cache/,'@cache', 'Save the answer for each input. The next request with that input can reuse it.'],
    [/\bprint\(/,'print(…)', 'Evaluate what is inside the parentheses, then show the result on the screen.'],
    [/\b(?:from|import)\b/,'import', 'Bring in a tool defined in another module so we can use it by name.'],
    [/\byield\b/,'yield', 'Give one result to the caller and pause. The next request continues from this place.'],
    [/->/,'->', 'The type after the arrow describes the value this function is expected to return.'],
    [/\bself\b/,'self', 'The object receiving this method call. Use a dot to read or change something it remembers.'],
    [/\bclass\b/,'class', 'Describe the information and actions that each object of this kind can have.'],
    [/\bint\(/,'int(…)', 'Convert a value such as text containing digits to an integer.'],
    [/\ball\(/,'all(…)', 'Succeed only if every test passes. A single failed test is enough to stop.'],
    [/\bbisect_left\(/,'bisect_left', 'Find the first position where this value could be inserted in sorted order.'],
    [/\bbisect_right\(/,'bisect_right', 'Find the gap after all equal values in the sorted sequence.'],
    [/\binput\(/,'input()', 'Read one line of text and remove its final newline.'],
    [/\bassert\b/,'assert', 'Check an expectation during testing. Normally a false result stops the program here.'],
    [/\bawait\b/,'await', 'Pause this task until the result is ready, allowing other tasks to make progress.'],
    [/\bwith\b/,'with', 'Enter a managed block. When it ends, cleanup runs automatically.'],
    [/^\s*#/m,'#', 'This starts a comment for the reader. Python skips it.'],
    [/:\s*$/m,':', 'The next indented lines belong to the block introduced here.']
  ],
  java: [
    [/\bPriorityQueue</,'PriorityQueue<T>', 'Remove the highest-priority item first. Here the smallest integer has the highest priority.'],
    [/\bString::length/,'String::length', 'Supply the length method as a rule. It receives a word and gives its length.'],
    [/\bInteger::sum/,'Integer::sum', 'Supply a method that takes two integers and returns their sum.'],
    [/\bInteger\.parseInt\(/,'Integer.parseInt(…)', 'Convert the digits in a string into an int so arithmetic works on the number.'],
    [/\.filter\(/,'.filter(…)', 'Keep only the items for which the supplied test returns true.'],
    [/\.map\(/,'.map(…)', 'Apply the same operation to each incoming value. Pass each result to the next stage.'],
    [/\bArrays\.sort\(/,'Arrays.sort(…)', 'Put the array in order in place. For numbers the default order runs from smallest to largest.'],
    [/\.remove\(\)/,'.remove()', 'Remove and return the item at the head of this queue. Check for an empty queue first if there might be no items.'],
    [/\.contains\(/,'.contains(…)', 'Ask whether this collection already holds the given item.'],
    [/\bArrays\.equals\(/,'Arrays.equals(…)', 'Check that two arrays have the same length and matching values at every position.'],
    [/(?<!Arrays)\.equals\(/,'.equals(…)', 'Compare the contents of two strings. This can succeed even when they are different objects.'],
    [/\bSystem\.arraycopy\(/,'System.arraycopy(…)', 'Copy a range of items. The five inputs give the source, where to start reading, the destination, where to start writing and how many items to copy.'],
    [/\bCollections\.reverse\(/,'Collections.reverse(…)', 'Reverse the order of the given list in place.'],
    [/\bList\.of\(/,'List.of(…)', 'Make a list from the given values in order. The list itself cannot be edited. No inputs gives an empty list.'],
    [/\b\.?remove\([^)]+/,'remove(value or index)', 'A set removes a specified value. For a list, an int index selects the position to remove.'],
    [/\.addFirst\(/,'.addFirst(…)', 'Place this item at the front of the deque.'],
    [/\.offer\(/,'.offer(…)', 'Offer a new item to the queue. With the queue in this example, it joins at the back.'],
    [/\bfor\s*\([^;()\n]+:/,'for (type item : collection)', 'Read the colon as “in”. This loop provides each value in order without asking you to manage an index.'],
    [/\bfor\s*\([^;]*;/,'for (start; test; update)', 'Run the start once. Test before each turn, run the body, then update the counter and test again.'],
    [/\bwhile\s*\(/,'while (…)', 'Check before each turn. Repeat the body as long as the condition stays true.'],
    [/\bif\s*\(/,'if (…)', 'Test the expression in parentheses. If true, run the following statement or the whole block in braces.'],
    [/\belse\b/,'else', 'Take this alternative when the previous test failed.'],
    [/\bpublic static void main\b/,'main', 'Java starts here. public allows access, static avoids creating a Main object and void means main returns no value. String[] args holds command-line text.'],
    [/\bstatic\b.*\bsolve\(/,'static', 'The method belongs to the class. main can call it without making an object. The type before solve describes its result.'],
    [/\b(?:HashMap|Map|LinkedHashMap)</,'Map<K,V>', 'The first type describes the keys. The second describes the value saved under each key.'],
    [/\b(?:HashSet|Set)</,'Set<T>', 'Keep only distinct items of type T. Adding a duplicate leaves the set unchanged.'],
    [/\b(?:ArrayDeque|Deque)</,'Deque<T>', 'A collection that can add or remove items at either end. The method used determines which end changes.'],
    [/\bQueue</,'Queue<T>', 'A waiting line. In this example we add at the back and remove from the front.'],
    [/\b(?:ArrayList|List)</,'List<T>', 'An ordered collection. T stands for the type of each item. ArrayList is a list that can grow.'],
    [/\bStringBuilder\b/,'StringBuilder', 'Collect characters in a single editable buffer before converting it to a string.'],
    [/\.getOrDefault\(/,'.getOrDefault(…)', 'Read the value saved for this key, falling back to the provided default if the key is missing.'],
    [/\.containsKey\(/,'.containsKey(…)', 'Check whether the map has an entry for this key.'],
    [/\.put\(/,'.put(key, value)', 'Save a value under this key. An older entry for that key is replaced.'],
    [/\.charAt\(/,'.charAt(i)', 'Read the character at position i, starting with 0 for the first character.'],
    [/\.length\(\)/,'.length()', 'Ask a string how many character units it contains. The last index is one less.'],
    [/\.length\b(?!\()/,'.length', 'Read the size of an array. Indices run from 0 up to length minus one.'],
    [/\.size\(/,'.size()', 'Count the entries currently held in the collection.'],
    [/\.isEmpty\(/,'.isEmpty()', 'Check whether there are zero items. A leading ! reverses the answer.'],
    [/\.push\(/,'.push(…)', 'Place an item on top of the stack.'],
    [/\.pop\(/,'.pop()', 'Remove and return the item on top of the stack.'],
    [/\.peek(?:First|Last)?\(/,'.peek…()', 'Look at an end without removing the item. For a stack, peek reads the top.'],
    [/\.addLast\(/,'.addLast(…)', 'Put this item at the back of the deque.'],
    [/\.removeFirst\(/,'.removeFirst()', 'Remove and return the first item.'],
    [/\.removeLast\(/,'.removeLast()', 'Remove and return the last item.'],
    [/\.add\(/,'.add(…)', 'Put an item in this collection. A list keeps its position and a set keeps only distinct entries.'],
    [/\.get\(/,'.get(…)', 'Read an entry by position in a list or by key in a map.'],
    [/\bArrays\.fill\(/,'Arrays.fill', 'Set every array position in the given range to the same starting value.'],
    [/\bArrays\.(?:deepToString|toString)\(/,'Arrays formatting', 'Turn array contents into readable text with brackets. deepToString also formats nested arrays.'],
    [/\(\s*double\s*\)/,'(double)', 'Convert this number before doing the calculation so a division can keep the fractional part.'],
    [/\(\s*long\s*\)/,'(long)', 'Use a wider integer before the arithmetic so larger intermediate values can fit.'],
    [/\bint\[\]\[\]/,'int[][]', 'An array of rows. The first index selects a row and the second selects a number inside it.'],
    [/\bint\[\](?!\[)/,'int[]', 'A fixed-length array of whole numbers. Read or update a position using its index.'],
    [/\bnew\b/,'new', 'Create a fresh object or array. The following type tells Java what to create.'],
    [/\?[^:]+:/,'test ? a : b', 'Choose a when the test is true or b when it is false. Only the chosen expression runs.'],
    [/&&/,'&&', 'Both tests must pass. If the first fails, Java skips the second.'],
    [/\|\|/,'||', 'At least one test must pass. If the first passes, Java skips the second.'],
    [/!(?!=)/,'!', 'Reverse the result of the test that follows.'],
    [/\+\+|--/,'++ / --', 'Increase or decrease by 1. After a variable, use its old value first. Before it, use its updated value.'],
    [/\.println\(/,'System.out.println', 'Evaluate the expression, write it to the screen and start a new line.'],
    [/\bString\b/,'String', 'This type holds a sequence of characters, such as a word or a sentence.'],
    [/\bint\b/,'int', 'This variable or method result holds a whole number.'],
    [/\blong\b/,'long', 'A whole-number type with room for larger values than int.'],
    [/\bboolean\b/,'boolean', 'A value that can be either true or false.'],
    [/\bnull\b/,'null', 'This reference points to no object. Check for it before following a link.'],
    [/\bimport\b/,'import', 'Allow code to refer to classes in another package by their short names.'],
    [/->/,'->', 'A lambda places its inputs on the left and its work on the right. In a switch this points to the matching result.'],
    [/\bvoid\b/,'void', 'The method performs an action without returning a value.'],
    [/[{}]/,'{ }', 'Braces group statements in a block or enclose the initial values of an array.'],
    [/;/,';', 'A semicolon ends a statement. In a for header it also separates the three loop parts.']
  ],
  shared: [
    [/\breturn\b/,'return', 'Finish this call now. If a value follows, send it back to the line that made the call. Printing is a separate action.'],
    [/\b(?:max)\(/,'max(…)', 'Choose the greatest value. This lets a running record stay unchanged when the next value is smaller.'],
    [/\bmin\(/,'min(…)', 'Choose the smallest of the available values.'],
    [/\babs\(/,'abs(…)', 'Find the distance from zero. For example, both −5 and 5 give 5.'],
    [/\b(?:sum)\(/,'sum(…)', 'Add the supplied numbers to get one total.'],
    [/\bcontinue\b/,'continue', 'Skip the rest of this turn and move to the next loop test.'],
    [/\bbreak\b/,'break', 'Leave the nearest loop immediately. Execution continues after it.'],
    [/\btry\b/,'try', 'Attempt these operations. A matching error handler can respond if one fails.'],
    [/\b(?:except|catch)\b/,'Error handler', 'Run this block when the indicated kind of error occurs.'],
    [/%=/,'%=', 'Divide by the right side and replace the old value with the remainder. If k is 6, then k %= 4 leaves 2 in k.'],
    [/\+=/,'+=', 'Add the right-hand value to the old value and store the result back.'],
    [/-=/,'-=', 'Subtract the right-hand value from the old value and store the result back.'],
    [/\*=/,'*=', 'Multiply the previous value by the right-hand value and store the result.'],
    [/\^=/,'^=', 'Combine with bitwise XOR and store the result. Two equal bits cancel to 0.'],
    [/%/,'%', 'Find the remainder after division. For example, 7 % 3 gives 1.'],
    [/!=/,'!=', 'Test whether the two sides are different.'],
    [/==/,'==', 'Test for equality. This asks a yes or no question and does not assign a value.'],
    [/>=/,'>=', 'Greater than or equal to. The boundary itself is included.'],
    [/<=/,'<=', 'Less than or equal to. The boundary itself is included.'],
    [/(?<![-=])>(?!=)/,'>', 'Greater than. Equal values fail this test.'],
    [/<(?!=)/,'<', 'Less than. Equal values fail this test.'],
    [/\b\w+\[[^\]]+\]\[/,'[row][column]', 'Read the first position to select a row, then use the second to pick an item inside that row.'],
    [/\b\w+\[0\]/,'[0]', 'Read or write the first position. Positions in a sequence start at zero.'],
    [/\b\w+\[\w+\]/,'[ … ]', 'Use the value inside the brackets to find an entry. Lists and arrays use positions. Dictionaries use keys.'],
    [/(?<![=<>!+\-*/%^])=(?!=)/,'=', 'Work out the right side first. Store that result in the name or position on the left.'],
    [/(?<![*/.])\*(?!=|\*)/,'*', 'Multiply the two numbers.'],
    [/(?<!\+)\+(?![+=])/,'+', 'Add two numbers. The same symbol can join text or combine two Python lists.'],
    [/(?:[\w\])])\s*-(?![>=-])/,'-', 'Subtract the value on the right from the value on the left.'],
    [/(?<!\/)\/(?![\/=])/,'/', 'Divide the left number by the right number.']
  ]
}
function syntaxFor(raw, lang){
  const py=lang==='py'
  const cleaned=raw.replace(/"[^"\n]*"|'[^'\n]*'/g,'""')
  const source=py?cleaned.replace(/#.+/g,'#'):
    cleaned.replace(/<[\w<>, ]*>/g,'').replace(/->/g,' → ')
  const items=[]
  const rules=py?notation.python:notation.java
  for(const [test,symbol,meaning] of [...rules,...notation.shared]){
    if(!test.test(symbol.includes('<')&&symbol.endsWith('>')||symbol==='->'?cleaned:source))continue
    if(symbol==='='&&py&&!/^[^#\n=]* = /m.test(source))continue
    if(symbol==='*'&&py&&source.includes('print(*'))continue
    if(symbol==='[ … ]'&&(items.some(x=>x[0].startsWith('['))||source.trim().startsWith('def ')))continue
    if(symbol==='in'&&/for .+ in /.test(source)&&!source.includes('not in'))continue
    if(symbol==='=='&&!py&&(/(slow==fast|x==y|==null)/.test(source))){
      items.push([symbol,'For object references this checks whether both refer to the same object, or whether a reference is null.'])
    }else items.push([symbol,meaning])
  }
  if(!items.length&&py&&/^\s*\w+\(.*\)\s*$/.test(source)){
    const name=source.trim().split('(')[0]
    items.push([name+'(…)', 'Call '+name+' now. The parentheses supply its inputs. When this call finishes, execution resumes here.'])
  }
  if(!items.length&&!py&&/^\s*(?:-?\d+|"")(?:\s*,\s*(?:-?\d+|""))*\s*$/.test(source)){
    items.push(['Array items', 'The values inside the braces go into the array in the order shown. A comma separates neighbouring items.'])
  }
  for(const item of items){
    if(item[0]==='+'&&!py)item[1]='Add two numbers. When one side is a string, join their text instead.'
    if(item[0]==='*'&&py)item[1]+=' With a sequence and an integer, repeat the sequence.'
    if(item[0]==='/')item[1]=py&&source.includes('Path(')?'Join the folder path and the file name to make one path.':
      item[1]+(py?' This produces a floating-point number.':' When both inputs are integers, discard the fractional part.')
  }
  const essentials=['+=','-=','*=','%=','^=','**','//=', '==','!=','>=','<=','+','*','-','/','=']
  const primary=essentials.map(token=>items.findIndex(([x])=>x===token)).find(index=>index!==-1)
  if(primary>0&&['#','int','long','boolean','{ }',';',':','System.out.println','print(…)'].includes(items[0][0])){
    items.unshift(...items.splice(primary,1))
  }
  return items
}

function createHindiExamForm() {
  // --- 1. DATA ---
  const questionsData = [ /* Your JSON here */ ];
  const answersData = [ /* Your JSON here */ ];

  // --- 2. INITIALIZE FORM ---
  const form = FormApp.create('CTET Paper-I (Fixed Version)')
      .setTitle('मुख्य परीक्षा पुस्तिका - प्रश्न-पत्र I')
      .setIsQuiz(true)
      .setCollectEmail(false);

  const answerMap = {};
  answersData.forEach(ans => {
    answerMap[ans.id] = ans.correctIndex;
  });

  // --- 3. LOOP THROUGH 150 QUESTIONS ---
  questionsData.forEach((q, index) => {
    const item = form.addMultipleChoiceItem();
    item.setTitle("Q" + q.id + ". " + q.text);

    const correctIdx = answerMap[q.id];

    // --- NEW CLEANING LOGIC START ---
    // This tracks which options we've already used for THIS specific question
    const seenOptions = new Set();
    
    const choices = q.options.map((opt, i) => {
      let finalOpt = opt ? opt.toString().trim() : "Option " + (i + 1); 
      
      // Check if this text has already appeared in this question
      if (seenOptions.has(finalOpt) || finalOpt === "") {
        // If it's a duplicate, add the index (1, 2, 3, etc) to make it unique
        finalOpt = finalOpt + " [" + (i + 1) + "]";
      }
      
      seenOptions.add(finalOpt);
      
      const isCorrect = (i === correctIdx);
      return item.createChoice(finalOpt, isCorrect);
    });
    // --- NEW CLEANING LOGIC END ---

    item.setChoices(choices)
        .setPoints(1)
        .setRequired(true);
        
    if ((index + 1) % 30 === 0 && (index + 1) < 150) {
      form.addPageBreakItem().setTitle('Next Section');
    }
  });

  Logger.log('Done! Editor URL: ' + form.getEditUrl());
}
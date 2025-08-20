        let currentScore = 0;
        let selectedOption = null;
        let currentQuestion = null;
        let discoveredEvidence = new Set();
        let currentLocation = 1;
        let solvedLocations = 0;

        const locationData = {
            1: { name: "Crime Scene", scene: "crime-scene", evidence: 3 },
            2: { name: "Laboratory", scene: "laboratory", evidence: 3 },
            3: { name: "Suspect's Office", scene: "suspects-office", evidence: 3 }
        };

        const questions = {
            'mirror-evidence': {
                title: 'Crime Scene - Mirror Analysis',
                text: 'The witness says: "The mirror showed a different person than who was standing in front of it." What does this statement suggest?',
                options: [
                    'The mirror was broken and distorted the reflection',
                    'The witness may have experienced a hallucination or supernatural event',
                    'Someone was hiding behind the mirror',
                    'The lighting was poor in the room'
                ],
                correct: 1,
                explanation: 'The witness describes an impossible event - mirrors showing different reflections suggests supernatural or psychological phenomena.',
                story: 'You document the impossible reflection. The mirror\'s surface seems to shimmer with an otherworldly energy...'
            },
            'book-analysis': {
                title: 'Crime Scene - Strange Literature',
                text: 'A book at the scene contains this passage: "Reality bends when observed through fractured glass." Which literary device is being used?',
                options: ['Simile', 'Metaphor', 'Personification', 'Alliteration'],
                correct: 1,
                explanation: 'This is a metaphor - reality is being compared to something that can bend, without using "like" or "as".',
                story: 'The book\'s pages flutter without any wind. You notice the text seems to change when you\'re not looking directly at it...'
            },
            'witness-statement': {
                title: 'Crime Scene - Witness Interview',
                text: 'The witness states: "I seen the same person in two places at once." How should this be corrected for a formal report?',
                options: [
                    'I seen the same person in two places at once.',
                    'I saw the same person in two places at once.',
                    'I have seen the same person in two places at once.',
                    'Both B and C are correct.'
                ],
                correct: 3,
                explanation: 'Both "I saw" (simple past) and "I have seen" (present perfect) are grammatically correct, depending on context.',
                story: 'The witness\'s testimony is recorded. Their eyes dart nervously, as if they\'re still seeing impossible things...'
            },
            'blood-spatter': {
                title: 'Crime Scene - Blood Pattern Analysis',
                text: 'The forensic report states: "The blood spatter pattern is inconsistent with the victim\'s position." What does "inconsistent" mean?',
                options: ['Matching perfectly', 'Not in agreement with', 'Very similar to', 'Exactly the same as'],
                correct: 1,
                explanation: '"Inconsistent" means not matching or not in agreement with something else.',
                story: 'The blood seems to defy gravity, flowing upward in impossible patterns...'
            },
            'footprints': {
                title: 'Crime Scene - Footprint Evidence',
                text: 'You find footprints that "abruptly terminate in the middle of the room." Which word best describes "terminate"?',
                options: ['Begin', 'Continue', 'End suddenly', 'Change direction'],
                correct: 2,
                explanation: '"Terminate" means to end or stop, often suddenly or abruptly.',
                story: 'The footprints simply vanish mid-step, as if the person disappeared into thin air...'
            },
            'security-footage': {
                title: 'Crime Scene - Video Analysis',
                text: 'The security camera shows: "Although the timestamp indicates 3:00 PM, the lighting suggests it was midnight." This sentence shows:',
                options: ['Cause and effect', 'Comparison', 'Contrast', 'Sequence'],
                correct: 2,
                explanation: 'The word "although" introduces a contrast between what the timestamp shows and what the lighting suggests.',
                story: 'Time itself seems fractured in this place. The footage shows impossible temporal anomalies...'
            },
            'microscope-analysis': {
                title: 'Laboratory - Microscopic Evidence',
                text: 'Under the microscope, you observe: "The sample exhibits crystalline structures that shouldn\'t exist in nature." What does "exhibits" mean in this context?',
                options: ['Hides', 'Shows or displays', 'Creates', 'Destroys'],
                correct: 1,
                explanation: '"Exhibits" means to show, display, or demonstrate something clearly.',
                story: 'The impossible crystals pulse with a faint light. Your equipment readings are off the charts...'
            },
            'chemical-test': {
                title: 'Laboratory - Chemical Analysis',
                text: 'The lab report reads: "The substance defies conventional chemical analysis." Which word could replace "defies"?',
                options: ['Follows', 'Resists', 'Accepts', 'Welcomes'],
                correct: 1,
                explanation: '"Defies" means to resist, challenge, or go against something.',
                story: 'The mysterious substance seems to change its molecular structure each time you test it...'
            },
            'dna-evidence': {
                title: 'Laboratory - DNA Sample',
                text: 'The DNA results show: "The sample contains genetic markers from multiple individuals simultaneously." What does "simultaneously" mean?',
                options: ['One after another', 'At the same time', 'Very slowly', 'In the past'],
                correct: 1,
                explanation: '"Simultaneously" means happening at exactly the same time.',
                story: 'The DNA belongs to three different people... but they\'re all the same person from different realities...'
            },
            'radiation-detector': {
                title: 'Laboratory - Radiation Analysis',
                text: 'The detector shows: "Unprecedented levels of dimensional radiation emanate from the sample." What does "emanate" mean?',
                options: ['Absorb into', 'Come out from', 'Reflect back to', 'Hide within'],
                correct: 1,
                explanation: '"Emanate" means to come out from or originate from a source.',
                story: 'The radiation readings spike whenever you approach. Something is leaking through from another dimension...'
            },
            'spectrometer': {
                title: 'Laboratory - Spectral Analysis',
                text: 'The spectrometer reading: "The wavelengths detected are theoretically impossible, yet empirically verified." What does "empirically" mean?',
                options: ['Based on theory', 'Based on observation', 'Based on guessing', 'Based on assumptions'],
                correct: 1,
                explanation: '"Empirically" means based on observation and experience rather than theory.',
                story: 'Your instruments confirm what shouldn\'t exist. Reality\'s rules are breaking down...'
            },
            'quantum-scanner': {
                title: 'Laboratory - Quantum Analysis',
                text: 'The quantum scanner reveals: "Particles exist in multiple states concurrently." What does "concurrently" mean?',
                options: ['One at a time', 'At the same time', 'Never together', 'In the future'],
                correct: 1,
                explanation: '"Concurrently" means happening at the same time or simultaneously.',
                story: 'The particles seem to exist in several realities at once. The quantum barrier is failing...'
            },
            'suspect-profile': {
                title: 'Suspect\'s Office - Background Check',
                text: 'The suspect\'s file states: "Dr. Chen has been researching parallel dimensions for decades." What does "parallel" mean in this context?',
                options: ['Crossing', 'Similar or corresponding', 'Opposite', 'Unrelated'],
                correct: 1,
                explanation: 'Parallel dimensions are alternate realities that exist alongside our own.',
                story: 'Dr. Chen\'s research notes mention "reality fractures" and "dimensional bleeding"...'
            },
            'phone-analysis': {
                title: 'Suspect\'s Office - Phone Records',
                text: 'Phone records show: "Dr. Chen made calls to numbers that don\'t exist in our reality." This sentence structure is an example of:',
                options: [
                    'Simple sentence',
                    'Compound sentence',
                    'Complex sentence',
                    'Compound-complex sentence'
                ],
                correct: 2,
                explanation: 'This is a complex sentence with a main clause and a dependent clause ("that don\'t exist in our reality").',
                story: 'The phone numbers lead to versions of people from other dimensions. The calls were warnings...'
            },
            'research-notes': {
                title: 'Suspect\'s Office - Research Documents',
                text: 'Dr. Chen\'s notes read: "The convergence is imminent; we must act expeditiously." What does "expeditiously" mean?',
                options: ['Very slowly', 'With great speed', 'Very carefully', 'Without thinking'],
                correct: 1,
                explanation: '"Expeditiously" means with speed and efficiency, done quickly.',
                story: 'The urgency in the notes is palpable. Dr. Chen was racing against time itself...'
            },
            'dimensional-map': {
                title: 'Suspect\'s Office - Dimensional Charts',
                text: 'A chart shows: "Reality barriers have deteriorated by 73% since the initial breach." What does "deteriorated" mean?',
                options: ['Improved greatly', 'Stayed the same', 'Become worse', 'Disappeared completely'],
                correct: 2,
                explanation: '"Deteriorated" means to become progressively worse or to decay.',
                story: 'The dimensional walls are crumbling. Multiple realities are bleeding into each other...'
            },
            'warning-message': {
                title: 'Suspect\'s Office - Final Warning',
                text: 'The last entry reads: "If you\'re reading this, the convergence has begun. The consequences will be catastrophic." What tone does this convey?',
                options: ['Optimistic', 'Urgent and dire', 'Casual', 'Confused'],
                correct: 1,
                explanation: 'The tone is urgent and dire, warning of catastrophic consequences.',
                story: 'This was Dr. Chen\'s final warning. They knew what was coming and tried to prevent it...'
            },
            'final-revelation': {
                title: 'Suspect\'s Office - The Truth',
                text: 'Dr. Chen\'s final note: "I tried to prevent the convergence, but the barriers between realities have become too thin." What is the tone of this message?',
                options: ['Hopeful', 'Angry', 'Regretful and concerned', 'Excited'],
                correct: 2,
                explanation: 'The tone shows regret ("I tried") and concern about the dangerous situation.',
                story: 'You\'ve solved it! Dr. Chen wasn\'t the villain - they were trying to save reality itself from collapsing...'
            }
        };

        function startGame() {
            document.getElementById('mainMenu').style.display = 'none';
            document.getElementById('storyIntro').classList.add('active');
        }

        function showInstructions() {
            showModal('Case Files - Investigation Guide', `
                <div style="text-align: left; line-height: 1.8;">
                    <h3 style="color: #e74c3c; margin-bottom: 1rem;">📋 How to Investigate:</h3>
                    <p><strong>🔍 Evidence Collection:</strong> Click on glowing evidence items to examine them</p>
                    <p><strong>🧠 Analysis Phase:</strong> Answer TOEFL questions to analyze each piece of evidence</p>
                    <p><strong>📝 Progress Tracking:</strong> Each correct answer reveals part of the mystery</p>
                    <p><strong>🚪 Location Access:</strong> Complete all evidence in a location to unlock the next area</p>
                    <p><strong>🕵️ Final Goal:</strong> Piece together the truth behind the shattered realities</p>
                    
                    <h3 style="color: #e74c3c; margin: 1.5rem 0 1rem 0;">🎯 TOEFL Skills Tested:</h3>
                    <p>• <strong>Vocabulary:</strong> Context clues and word meanings</p>
                    <p>• <strong>Grammar:</strong> Sentence structure and verb tenses</p>
                    <p>• <strong>Reading:</strong> Comprehension and inference</p>
                    <p>• <strong>Critical Thinking:</strong> Tone and literary devices</p>
                    
                    <h3 style="color: #e74c3c; margin: 1.5rem 0 1rem 0;">💡 Investigation Tips:</h3>
                    <p>• Read questions carefully - context is key</p>
                    <p>• Look for signal words that indicate relationships</p>
                    <p>• Consider the supernatural theme when analyzing evidence</p>
                    <p>• Don't rush - take time to understand each clue</p>
                </div>
            `);
        }

        function showAbout() {
            showModal('About Shattered Reality', `
                <div style="text-align: center; line-height: 1.8;">
                    <h2 style="color: #e74c3c; margin-bottom: 1.5rem;">🕵️ SHATTERED REALITY</h2>
                    <p style="font-style: italic; margin-bottom: 2rem;">A supernatural detective mystery that combines thrilling investigation with TOEFL English practice.</p>
                    
                    <div style="text-align: left;">
                        <h3 style="color: #e74c3c; margin-bottom: 1rem;">🎮 What You'll Do:</h3>
                        <p>• Investigate 18 pieces of evidence across 3 locations</p>
                        <p>• Answer TOEFL questions to analyze supernatural clues</p>
                        <p>• Uncover Dr. Chen's dimensional research</p>
                        <p>• Solve the mystery of reality's fractures</p>
                        
                        <h3 style="color: #e74c3c; margin: 1.5rem 0 1rem 0;">📚 Skills Practiced:</h3>
                        <p>• Reading comprehension and vocabulary</p>
                        <p>• Grammar analysis and sentence structure</p>
                        <p>• Critical thinking and inference</p>
                        
                        <p style="text-align: center; margin-top: 2rem; font-style: italic; color: #f39c12;">
                            Can you solve the case and save reality itself?
                        </p>
                    </div>
                </div>
            `);
        }

        function showModal(title, content) {
            const modal = document.createElement('div');
            modal.className = 'question-modal';
            modal.innerHTML = `
                <div class="question-content" style="max-width: 800px;">
                    <h2 class="question-title">${title}</h2>
                    <div class="question-text">${content}</div>
                    <button class="submit-btn" onclick="closeCustomModal(this)">Close</button>
                </div>
            `;
            document.body.appendChild(modal);

            // Trigger animation after a brief delay
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);

            // Close on outside click
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeCustomModal(modal.querySelector('.submit-btn'));
                }
            });
        }

        function closeCustomModal(button) {
            const modal = button.closest('.question-modal');
            modal.classList.remove('active');
            setTimeout(() => {
                modal.remove();
            }, 500);
        }

        function enterGame() {
            document.getElementById('storyIntro').classList.remove('active');
            document.getElementById('gameContainer').classList.add('active');
            showCaseTitle('Investigating: Crime Scene');
            updateProgress();
        }

        function backToMenu() {
            document.getElementById('gameContainer').classList.remove('active');
            document.getElementById('mainMenu').style.display = 'flex';

            // Reset game state
            currentScore = 0;
            discoveredEvidence.clear();
            currentLocation = 1;
            solvedLocations = 0;
            document.getElementById('score').textContent = '0';

            // Reset all evidence items
            document.querySelectorAll('.evidence-item').forEach(item => {
                item.style.display = 'flex';
            });

            // Reset navigation
            document.getElementById('crimeBtn').disabled = false;
            document.getElementById('labBtn').disabled = true;
            document.getElementById('officeBtn').disabled = true;

            switchScene('crime-scene');
        }

        function showCaseTitle(title) {
            const caseTitle = document.getElementById('caseTitle');
            caseTitle.textContent = title;
            caseTitle.classList.add('show');

            setTimeout(() => {
                caseTitle.classList.remove('show');
            }, 3000);
        }

        function updateProgress() {
            const totalEvidence = 18;
            const progress = (discoveredEvidence.size / totalEvidence) * 100;
            document.getElementById('progressFill').style.width = progress + '%';
            document.getElementById('progressText').textContent = `Evidence: ${discoveredEvidence.size}/${totalEvidence}`;
        }

        function switchScene(sceneName) {
            // Hide all scenes
            document.querySelectorAll('.scene').forEach(scene => {
                scene.classList.add('hidden');
            });

            // Show selected scene
            document.getElementById(sceneName).classList.remove('hidden');

            // Update navigation buttons
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });

            if (sceneName === 'crime-scene') {
                document.getElementById('crimeBtn').classList.add('active');
                currentLocation = 1;
            } else if (sceneName === 'laboratory') {
                document.getElementById('labBtn').classList.add('active');
                currentLocation = 2;
            } else if (sceneName === 'suspects-office') {
                document.getElementById('officeBtn').classList.add('active');
                currentLocation = 3;
            }

            updateProgress();
        }

        function checkLocationCompletion() {
            const locationEvidence = {
                'crime-scene': ['mirror-evidence', 'book-analysis', 'witness-statement', 'blood-spatter', 'footprints', 'security-footage'],
                'laboratory': ['microscope-analysis', 'chemical-test', 'dna-evidence', 'radiation-detector', 'spectrometer', 'quantum-scanner'],
                'suspects-office': ['suspect-profile', 'phone-analysis', 'research-notes', 'dimensional-map', 'warning-message', 'final-revelation']
            };

            // Check if current location is complete
            const currentSceneEvidence = locationEvidence[document.querySelector('.scene:not(.hidden)').id];
            const locationComplete = currentSceneEvidence.every(e => discoveredEvidence.has(e));

            if (locationComplete) {
                solvedLocations++;

                if (currentLocation === 1) {
                    document.getElementById('labBtn').disabled = false;
                    setTimeout(() => {
                        showCaseTitle('Laboratory Access Granted');
                        alert('🔬 Crime Scene Analyzed!\n\nYou\'ve gathered enough evidence to access the laboratory. The mystery deepens...');
                    }, 1000);
                } else if (currentLocation === 2) {
                    document.getElementById('officeBtn').disabled = false;
                    setTimeout(() => {
                        showCaseTitle('Suspect\'s Office Unlocked');
                        alert('🕵️ Laboratory Investigation Complete!\n\nThe evidence points to Dr. Chen\'s office. Time for the final confrontation...');
                    }, 1000);
                } else if (currentLocation === 3) {
                    setTimeout(() => {
                        showCaseSolved();
                    }, 1000);
                }
            }
        }

        function showCaseSolved() {
            const finalScore = currentScore;
            const percentage = Math.round((finalScore / 18) * 100);

            // Show brief success message first
            setTimeout(() => {
                let message = `🎊 CASE SOLVED! 🎊\n\nEvidence Analyzed: ${finalScore}/18 (${percentage}%)\n\n`;

                if (percentage >= 90) {
                    message += "Outstanding detective work!";
                } else if (percentage >= 70) {
                    message += "Excellent investigation!";
                } else if (percentage >= 50) {
                    message += "Good detective work!";
                } else {
                    message += "Case solved! Keep practicing!";
                }

                alert(message);

                // Show ending scene after alert
                setTimeout(() => {
                    showEndingScene();
                }, 500);
            }, 1000);
        }

        function showEndingScene() {
            const finalScore = currentScore;
            const percentage = Math.round((finalScore / 18) * 100);

            const endingContent = document.getElementById('endingContent');
            const endingTitle = document.getElementById('endingTitle');
            const endingText = document.getElementById('endingText');
            const endingMessage = document.getElementById('endingMessage');
            const endingButton = document.getElementById('endingButton');

            if (percentage < 50) {
                // Failure ending
                endingContent.classList.add('failure');
                endingTitle.classList.add('failure');
                endingTitle.textContent = 'Case Failed';

                endingText.innerHTML = `
                    Reality continues to fracture around you. The evidence was there, but you missed too many crucial clues.
                    <br><br>
                    Dr. Chen's dimensional barriers have collapsed completely. Multiple realities are now bleeding into each other, 
                    creating chaos that could have been prevented.
                    <br><br>
                    The investigation has ended in failure, but perhaps... with more practice, you could have saved reality itself.
                `;

                endingMessage.className = 'case-failed';
                endingMessage.textContent = 'Case Failed - Reality Shattered';

                endingButton.classList.add('retry');
                endingButton.textContent = 'Try Again';
            } else {
                // Success ending (original)
                endingContent.classList.remove('failure');
                endingTitle.classList.remove('failure');
                endingTitle.textContent = 'Case Closed';

                endingText.innerHTML = `
                    The dimensional barriers have been stabilized, but the mystery runs deeper than anyone imagined. 
                    Dr. Chen's research has opened doorways to infinite realities, each with their own secrets waiting to be uncovered.
                    <br><br>
                    As you close this case file, you notice something strange... the mirror in your office is showing a reflection that isn't quite right.
                    <br><br>
                    Reality may be more fragile than we ever knew.
                `;

                endingMessage.className = 'to-be-continued';
                endingMessage.textContent = 'To Be Continued...';

                endingButton.classList.remove('retry');
                endingButton.textContent = 'Return to Main Menu';
            }

            document.getElementById('gameContainer').classList.remove('active');
            document.getElementById('endingScene').classList.add('active');
        }

        function backToMenuFromEnding() {
            document.getElementById('endingScene').classList.remove('active');
            setTimeout(() => {
                backToMenu();
            }, 1000);
        }

        function showQuestion(questionId) {
            if (discoveredEvidence.has(questionId)) {
                return;
            }

            currentQuestion = questionId;
            const question = questions[questionId];

            document.getElementById('questionTitle').textContent = question.title;
            document.getElementById('questionText').textContent = question.text;

            const optionsContainer = document.getElementById('options');
            optionsContainer.innerHTML = '';

            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = option;
                optionDiv.onclick = () => selectOption(index);
                optionsContainer.appendChild(optionDiv);
            });

            document.getElementById('feedback').style.display = 'none';
            document.getElementById('submitBtn').disabled = true;
            document.getElementById('questionModal').classList.add('active');
            selectedOption = null;
        }

        function selectOption(index) {
            selectedOption = index;

            document.querySelectorAll('.option').forEach((option, i) => {
                option.classList.remove('selected');
                if (i === index) {
                    option.classList.add('selected');
                }
            });

            document.getElementById('submitBtn').disabled = false;
        }

        function submitAnswer() {
            if (selectedOption === null) return;

            const question = questions[currentQuestion];
            const isCorrect = selectedOption === question.correct;

            // Show correct/incorrect styling
            document.querySelectorAll('.option').forEach((option, i) => {
                if (i === question.correct) {
                    option.classList.add('correct');
                } else if (i === selectedOption && !isCorrect) {
                    option.classList.add('incorrect');
                }
            });

            // Update score
            if (isCorrect) {
                currentScore++;
                document.getElementById('score').textContent = currentScore;
            }

            // Show feedback with story element
            const feedback = document.getElementById('feedback');
            feedback.style.display = 'block';
            feedback.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
            feedback.innerHTML = `
                <strong>${isCorrect ? 'Evidence Analyzed!' : 'Analysis Incomplete'}</strong><br>
                ${question.explanation}<br><br>
                <em>🔍 ${question.story}</em>
            `;

            // Mark evidence as discovered
            discoveredEvidence.add(currentQuestion);

            // Hide the clicked evidence
            document.querySelector(`[data-question="${currentQuestion}"]`).style.display = 'none';

            // Update progress
            updateProgress();

            // Change submit button to close
            const submitBtn = document.getElementById('submitBtn');
            submitBtn.textContent = 'Continue Investigation';
            submitBtn.onclick = closeModal;
        }

        function closeModal() {
            document.getElementById('questionModal').classList.remove('active');

            // Reset submit button
            const submitBtn = document.getElementById('submitBtn');
            submitBtn.textContent = 'Analyze Evidence';
            submitBtn.onclick = submitAnswer;

            // Check for location completion
            checkLocationCompletion();
        }

        // Add click listeners to all evidence items
        document.querySelectorAll('.evidence-item').forEach(item => {
            item.addEventListener('click', () => {
                const questionId = item.getAttribute('data-question');
                showQuestion(questionId);
            });
        });

        // Close modal when clicking outside
        document.getElementById('questionModal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('questionModal')) {
                closeModal();
            }
        });
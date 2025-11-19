
export default {
  "header": {
    "title": "Digital Logic"
  },
  "sidebar": {
    "title": "Digital Logic"
  },
  "nav": {
    "moduleTitle": "Digital Logic",
    "booleanAlgebra": "Boolean Algebra",
    "kvMaps": "KV Maps",
    "combinatorialCircuits": "Combinatorial Circuits",
    "sequentialCircuits": "Sequential Circuits",
    "automata": "Automata",
    "explanation": "Explanation",
    "examples": "Real Life Examples",
    "exercises": "Exercises",
    "simulation": "Simulation"
  },
  "comingSoon": {
    "title": "Coming Soon!",
    "description": "This section is currently under construction. Please check back later."
  },
  "booleanAlgebra": {
    "explanation": {
      "title": "Boolean Algebra",
      "description": "Boolean Algebra is the branch of algebra in which the values of the variables are the truth values true and false, usually denoted 1 and 0 respectively. It is fundamental in the design of digital circuits.",
      "lawsTitle": "Basic Laws",
      "laws": {
        "identity": "<strong>Identity Law:</strong> A + 0 = A, A • 1 = A",
        "null": "<strong>Null Law:</strong> A + 1 = 1, A • 0 = 0",
        "idempotent": "<strong>Idempotent Law:</strong> A + A = A, A • A = A",
        "inverse": "<strong>Inverse Law:</strong> A + Ā = 1, A • Ā = 0",
        "commutative": "<strong>Commutative Law:</strong> A + B = B + A, A • B = B • A",
        "associative": "<strong>Associative Law:</strong> (A + B) + C = A + (B + C), (A • B) • C = A • (B • C)",
        "distributive": "<strong>Distributive Law:</strong> A • (B + C) = (A • B) + (A • C), A + (B • C) = (A + B) • (A + C)",
        "deMorgan": "<strong>De Morgan's Law:</strong> <span class=\"font-mono\">(A + B)&#773; = Ā • B&#773;</span>, <span class=\"font-mono\">(A • B)&#773; = Ā + B&#773;</span>"
      }
    },
    "examples": {
      "title": "Real Life Example: Home Security System",
      "description": "Let's see how Boolean Algebra is used in a basic home alarm system.",
      "scenarioTitle": "The Scenario",
      "scenario": "Imagine you want an alarm to sound if either the front door is open OR the window is broken, but only if the master switch is turned ON.",
      "variablesTitle": "Defining Variables",
      "variables": {
        "d": "D = Door Open (1 if open, 0 if closed)",
        "w": "W = Window Broken (1 if broken, 0 if intact)",
        "m": "M = Master Switch (1 if armed, 0 if disarmed)",
        "a": "A = Alarm Sounding (Output)"
      },
      "logicTitle": "The Logic",
      "logic": "The intrusion condition is (Door OR Window). The alarm only sounds if intrusion is true AND Master is true.",
      "expression": "A = M • (D + W)"
    },
    "simulation": {
      "title": "Truth Table Generator",
      "description": "Enter a boolean expression using uppercase letters as variables (e.g., A, B). Use & or * for AND, | or + for OR, and ! for NOT.",
      "inputLabel": "Boolean Expression",
      "generateButton": "Generate Table",
      "errorTitle": "Error",
      "errorInvalidExpression": "Invalid expression. Please check your syntax.",
      "errorNoVariables": "No variables found. Please use uppercase letters like A, B, C.",
      "errorTooManyVariables": "Too many variables (max 8)."
    }
  },
  "kvMaps": {
    "explanation": {
      "title": "Karnaugh-Veitch (KV) Maps",
      "description": "A Karnaugh map is a method of simplifying Boolean algebra expressions. It is a grid-like representation of a truth table, where cells are arranged so that adjacent cells differ in only one variable. This allows for easy identification of groups of 1s, which correspond to simplified terms in the final expression.",
      "howItWorksTitle": "How it Works",
      "steps": {
        "1": "<strong>1. Grid Setup:</strong> The map is a 2D grid. For a 4-variable map (A, B, C, D), the rows might be labeled by AB and columns by CD.",
        "2": "<strong>2. Gray Code:</strong> The row and column indices use Gray code (e.g., 00, 01, 11, 10). This is crucial because only one bit changes between adjacent indices, which makes physical adjacency correspond to logical adjacency.",
        "3": "<strong>3. Plotting Minterms:</strong> Fill the map with 1s corresponding to the minterms (true outputs) of your function.",
        "4": "<strong>4. Grouping:</strong> Group adjacent 1s into rectangular blocks of sizes that are powers of two (1, 2, 4, 8, 16...). The map wraps around, so the top and bottom edges are adjacent, as are the left and right edges.",
        "5": "<strong>5. Simplification:</strong> Each group represents a simplified product term. Identify which variables remain constant within the group to form the term. The final simplified expression is the sum (OR) of all these product terms."
      }
    },
    "examples": {
      "title": "Real Life Example: Majority Vote",
      "description": "KV Maps are excellent for simplifying logic in decision-making systems.",
      "scenarioTitle": "The Scenario",
      "scenario": "A committee has 3 members (A, B, C). A proposal passes if the majority (2 or more) vote YES.",
      "analysisTitle": "Analysis",
      "analysis": "We list all cases where 2 or 3 members vote YES (1).",
      "minterms": "Winning combinations (Minterms): (A=0, B=1, C=1), (1,0,1), (1,1,0), (1,1,1).",
      "simplificationTitle": "Simplification with KV Map",
      "simplification": "Plotting these 1s on a KV map allows us to group them. Instead of writing '(!A•B•C) + (A•!B•C) + (A•B•!C) + (A•B•C)', the KV map groups show us that A and B voting yes is sufficient, OR B and C, OR A and C.",
      "result": "Result: Output = (A • B) + (B • C) + (A • C)"
    },
    "simulation": {
      "title": "Interactive 4x4 KV Map",
      "description": "Click on the cells to toggle their value between 0 and 1. The rows (AB) and columns (CD) are indexed using Gray code.",
      "resetButton": "Reset Grid"
    }
  },
  "combinatorialCircuits": {
    "explanation": {
      "title": "Combinatorial Circuits",
      "description": "Combinatorial logic circuits are circuits where the output depends only on the present combination of inputs. Unlike sequential circuits, they have no memory.",
      "componentsTitle": "Common Components",
      "components": {
        "adder": "<strong>Adders:</strong> Circuits that perform addition of numbers (Half Adder, Full Adder).",
        "multiplexer": "<strong>Multiplexer (MUX):</strong> Selects one of several input signals and forwards it to a single output.",
        "decoder": "<strong>Decoder:</strong> Converts binary information from n input lines to 2^n unique output lines.",
        "encoder": "<strong>Encoder:</strong> Performs the inverse operation of a decoder."
      }
    },
    "examples": {
      "title": "Real Life Example: Digital Music Selector",
      "description": "Combinatorial circuits like Multiplexers are used everywhere to route data.",
      "scenarioTitle": "The Scenario: Multiplexer (MUX)",
      "scenario": "Imagine a stereo system with 2 inputs: a Bluetooth receiver (Input 0) and a CD Player (Input 1). You have a single switch 'Source Select'.",
      "analogyTitle": "The Analogy",
      "analogy": "Think of it like a train track switch. The data (music) is the train. The switch decides which track connects to the speaker.",
      "logicTitle": "Logic Operation",
      "logic": "If Selector (S) is 0, Output (Y) connects to Input 0. If Selector (S) is 1, Output (Y) connects to Input 1.",
      "expression": "Y = (!S • Input0) + (S • Input1)"
    },
    "simulation": {
      "title": "Full Adder Simulation",
      "description": "Interact with a 1-bit Full Adder. Toggle the inputs (A, B, Carry In) to see how they affect the Sum and Carry Out.",
      "inputs": "Inputs",
      "outputs": "Outputs",
      "truthTable": "Truth Table"
    }
  },
  "sequentialCircuits": {
    "explanation": {
      "title": "Sequential Circuits",
      "description": "Sequential circuits are logic circuits where the output depends not only on the present value of its inputs but also on the past history of its inputs. This memory capability is what distinguishes them from combinatorial circuits.",
      "componentsTitle": "Key Concepts & Components",
      "components": {
        "memory": "<strong>Memory / State:</strong> The stored 'history' is called the state. The circuit moves through a sequence of states.",
        "clock": "<strong>Clock Signal:</strong> Most sequential circuits are synchronous, meaning they change state only at discrete times defined by a clock signal.",
        "flipflop": "<strong>Flip-Flops:</strong> The fundamental building block. A bistable multivibrator that can store 1 bit of data (e.g., SR, JK, D, T Flip-Flops).",
        "counters": "<strong>Registers & Counters:</strong> Created by chaining Flip-Flops together to store multiple bits or count events."
      }
    },
    "examples": {
      "title": "Real Life Example: Traffic Light Controller",
      "description": "A traffic light is a classic example of a Sequential Circuit (State Machine).",
      "scenarioTitle": "The Scenario",
      "scenario": "A traffic light doesn't just look at car sensors; it remembers what color it currently is to decide what color to show next.",
      "analogyTitle": "The Sequence",
      "analogy": "Green -> Yellow -> Red -> Green. The output (Light Color) depends on the current state.",
      "logicTitle": "State Logic",
      "logic": "If current state is GREEN and timer expires, next state is YELLOW. If current is YELLOW, next is RED. It cannot jump from Green to Red directly without passing through Yellow.",
      "expression": "NextState = f(CurrentState, Inputs)"
    },
    "simulation": {
      "title": "D Flip-Flop Simulation",
      "description": "A D (Data) Flip-Flop captures the value of the D-input at the moment the Clock signal rises (Low to High transition).",
      "controls": "Controls",
      "clockPulse": "Pulse Clock",
      "state": "Current State"
    }
  },
  "automata": {
    "explanation": {
      "title": "Automata & Finite State Machines",
      "description": "A Finite State Machine (FSM) is a mathematical model of computation. It is an abstract machine that can be in exactly one of a finite number of states at any given time.",
      "conceptsTitle": "Core Concepts",
      "concepts": {
        "state": "<strong>State:</strong> A condition or situation describing the system at a specific point in time (e.g., 'On', 'Off', 'Locked').",
        "transition": "<strong>Transition:</strong> The change from one state to another triggered by an input.",
        "moore": "<strong>Moore Machine:</strong> An FSM where the outputs are determined <em>only</em> by the current state.",
        "mealy": "<strong>Mealy Machine:</strong> An FSM where the outputs are determined by the current state <em>and</em> the current inputs."
      }
    },
    "examples": {
      "title": "Real Life Example: Subway Turnstile",
      "description": "A turnstile is a perfect example of a simple Finite State Machine with two states.",
      "scenarioTitle": "The Scenario",
      "scenario": "A turnstile can be either 'Locked' or 'Unlocked'. You put a coin in to unlock it, and you push the bar to pass through.",
      "statesTitle": "States & Transitions",
      "states": "State 1: <strong>Locked</strong>. (Input: Push -> Stay Locked. Input: Coin -> Transition to Unlocked).<br/>State 2: <strong>Unlocked</strong>. (Input: Push -> Transition to Locked. Input: Coin -> Stay Unlocked).",
      "diagram": "Diagram",
      "summary": "The machine doesn't have complex memory; it just knows if it is currently locked or not."
    },
    "simulation": {
      "title": "Automata Simulation",
      "tabs": {
        "detector": "Sequence Detector (101)",
        "builder": "Build Your Own"
      },
      "detector": {
        "description": "This Moore Machine detects the binary sequence '101'. Start typing 0s and 1s. The state moves based on your input. When the sequence 101 is detected, the output becomes 1.",
        "currentState": "Current State",
        "currentOutput": "Output",
        "inputSequence": "Input History",
        "reset": "Reset",
        "legend": {
          "s0": "S0: Start / Reset",
          "s1": "S1: Received '1'",
          "s2": "S2: Received '10'",
          "s3": "S3: Detected '101'"
        }
      },
      "builder": {
        "description": "Drag states from the palette to the canvas. Connect them to build your own FSM. Double click a state to make it final.",
        "tools": {
          "palette": "Components",
          "state": "State",
          "transition": "Transition Mode",
          "select": "Select Mode",
          "delete": "Clear All"
        },
        "controls": {
          "inputLabel": "Test Input (0/1)",
          "inputPlaceholder": "e.g., 0110",
          "run": "Run",
          "reset": "Reset"
        },
        "instructions": {
          "drag": "Drag 'State' to canvas",
          "connect": "Click 'Transition', then click two states",
          "final": "Double-click state to toggle Final",
          "start": "Right-click to set Start",
          "run": "Enter 0s and 1s and click Run"
        },
        "status": {
          "idle": "Ready",
          "running": "Running...",
          "accepted": "Accepted!",
          "rejected": "Rejected / Stuck"
        }
      }
    },
    "exercises": {
      "title": "Automata Exercises",
      "questionCount": "Question {current} of {total}",
      "next": "Next Question",
      "prev": "Previous",
      "check": "Check Answer",
      "correct": "Correct!",
      "incorrect": "Incorrect. Try again.",
      "q1": {
        "question": "What distinguishes a Moore Machine from a Mealy Machine?",
        "options": {
          "a": "A Moore machine has no outputs.",
          "b": "In a Moore machine, outputs depend only on the current state.",
          "c": "In a Moore machine, outputs depend on the current state and inputs."
        },
        "explanation": "In a Moore machine, the output is determined solely by the current state. In a Mealy machine, it depends on both the state and the input."
      },
      "q2": {
        "question": "If a sequence detector is designed to detect '101' and is currently in state '10', what happens if the next input is '0'?",
        "options": {
          "a": "It transitions to the success state.",
          "b": "It stays in the current state.",
          "c": "It resets to the start state."
        },
        "explanation": "The sequence would become '100'. Since '100' is not the start of '101', the machine resets to the initial state (or an earlier state depending on logic, but usually start for '100')."
      },
      "q3": {
        "question": "A Finite State Machine (FSM) consists of states, inputs, outputs, and...?",
        "options": {
          "a": "An infinite tape for storage.",
          "b": "A transition function.",
          "c": "A random number generator."
        },
        "explanation": "An FSM is defined by its states, inputs, outputs, initial state, and a transition function that maps (State, Input) -> Next State."
      }
    }
  }
}

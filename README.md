# Event Registration Organiser

**An event sign-up page that runs on a queue, a stack and a waiting list.** Data Structures course project, in JavaScript and in C.

| Structure | What it does here |
|---|---|
| **Queue** (first in, first out) | Normal registrations, 10 per event. The first to register is the first to leave |
| **Stack** (last in, first out) | Priority registrations, 5 per event. The latest is handled first |
| **Waiting list** (a second queue) | Fills up when the queue is full. When a place opens, the next person moves in by themselves |

You can also search for a person, remove someone by name, and see live counts. The same name can't register twice for one event.

## Run it

**[Try it live](https://ganath-avinash.github.io/DSA-CAPS/)**

**In the browser:** open `intro.html` or `index.html`. No installation needed. Sample events are filled in, and changes are lost when the page is reloaded.

**In C:**

```bash
gcc "Source Code C/DSACAPS.c" -o events
./events
```

Made by [Ganath Avinash](https://github.com/Ganath-Avinash).

# Review rules for the scripts

- Flag a function that reads the file system, the arguments or the environment where a value given by `main`
  would do.
- Flag a test file without input that must fail.
- Flag a failure message that does not say which file is wrong and what is expected.
- Flag a hook script that blocks a tool or a commit on its own error.
- Do not flag a helper that two scripts each have a copy of: a script imports nothing from another script.

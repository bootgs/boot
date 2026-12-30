# Review rules for the scripts

Applies to the maintenance scripts in this folder. `code-health` checks the layout, the imports and that a function
has a test file; do not repeat it.

- Flag a function that does two jobs or reads the file system, the arguments or the environment where a value
  given by `main` would do: such a function is hard to test.
- Flag a test file that does not include input that must fail.
- Flag a check script whose failure message does not say which file is wrong and what is expected.
- Flag a hook script that can block a tool or a commit on its own error, as opposed to a finding.
- Do not flag a helper that two scripts each have a copy of: a script imports nothing from another script.

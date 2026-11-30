# Notes

v-model.number is like a normal v-model that links an input element and a variable, but it automatically converts the input to be a number.

The summary panel stays summarized because Vue is reactive, you only have to declare what the data looks like once and then it updates itself.

When there are no eligalbe students, the app displays "No students match the current filters." This is achieved by having the grade table component check the length of the filtered students list that it takes, and then it displays that if the length is zero.

It has to emit clear filters, because if it didn't, the input fields would remain unchanged, and that would either cause the values to not change at all due to the reactivity or just not be representative of what was being displayed.
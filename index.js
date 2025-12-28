function greet(name) {
  return `Hello, ${name}!`;
}

function sum(...args)
{
   return args.reduce((num , total) => num + total , 0);
}

module.exports = {
  greet , sum
};

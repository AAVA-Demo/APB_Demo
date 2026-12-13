(function(){
'use strict';
angular.module('creditCardApp')
.factory('TransactionCategorizationFactory',function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var rules={
'whole foods':'Food & Dining',
'starbucks':'Food & Dining',
'shell':'Fuel',
'chevron':'Fuel',
'amazon':'Shopping',
'target':'Shopping',
'best buy':'Shopping',
'delta':'Travel',
'uber':'Travel',
'netflix':'Entertainment',
'spotify':'Entertainment',
'electric':'Utilities',
'water':'Utilities',
'cvs':'Healthcare',
'coursera':'Education'
};
function categorize(transaction){
if(transaction.category){
return transaction;
}
var merchant=transaction.merchantName.toLowerCase();
for(var key in rules){
if(merchant.indexOf(key)!==-1){
transaction.category=rules[key];
return transaction;
}
}
transaction.category='Miscellaneous';
return transaction;
}
function categorizeTransactions(transactions){
return transactions.map(categorize);
}
return{
categorize:categorize,
categorizeTransactions:categorizeTransactions,
getCategories:function(){return categories;}
};
});
})();
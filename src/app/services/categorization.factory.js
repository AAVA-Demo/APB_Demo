(function(){
'use strict';
angular.module('creditCardApp').factory('CategorizationFactory',[function(){
var categoryPatterns={
'Food & Dining':['restaurant','cafe','coffee','dining','food'],
'Fuel':['gas','fuel','petrol','shell','bp'],
'Shopping':['store','shop','mall','amazon','walmart'],
'Travel':['airline','hotel','travel','booking','uber'],
'Entertainment':['cinema','movie','theater','netflix','spotify'],
'Utilities':['electric','water','utility','internet','phone'],
'Healthcare':['hospital','doctor','pharmacy','medical','health'],
'Education':['university','school','college','education','tuition'],
'Miscellaneous':['other','misc']
};
function categorizeTransaction(transaction){
if(transaction.category){
return transaction.category;
}
var merchant=(transaction.merchant||'').toLowerCase();
for(var category in categoryPatterns){
var patterns=categoryPatterns[category];
for(var i=0;i<patterns.length;i++){
if(merchant.indexOf(patterns[i])!==-1){
return category;
}
}
}
return'Miscellaneous';
}
return{
categorize:function(transactions){
return transactions.map(function(txn){
var categorized=angular.copy(txn);
categorized.category=categorizeTransaction(txn);
return categorized;
});
},
categorizeTransactions:function(transactions){
return this.categorize(transactions);
}
};
}]);
})();
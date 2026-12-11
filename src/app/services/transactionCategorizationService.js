(function(){
'use strict';
angular.module('creditCardApp').service('transactionCategorizationService',[function(){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.categorizeTransactions=function(transactions){
if(!transactions||!Array.isArray(transactions))return[];
const categorizedData={};
categories.forEach(cat=>{
categorizedData[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
let totalAmount=0;
transactions.forEach(txn=>{
const cat=txn.category||'Miscellaneous';
if(categorizedData[cat]){
categorizedData[cat].totalAmount+=txn.amount||0;
categorizedData[cat].transactionCount++;
totalAmount+=txn.amount||0;
}
});
Object.keys(categorizedData).forEach(cat=>{
if(totalAmount>0){
categorizedData[cat].percentage=(categorizedData[cat].totalAmount/totalAmount)*100;
}
});
return Object.values(categorizedData);
};
this.getCategories=function(){
return categories;
};
}]);
})();
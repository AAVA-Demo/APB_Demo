(function(){
'use strict';
angular.module('creditCardApp').service('AggregationService',['CategoryService',function(CategoryService){
const self=this;
self.aggregateByCategory=function(transactions){
if(!transactions||!Array.isArray(transactions))return[];
const categoryMap=new Map();
transactions.forEach(txn=>{const cat=txn.category||'Miscellaneous';if(!categoryMap.has(cat)){categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0,transactions:[]});}
const catData=categoryMap.get(cat);catData.totalAmount+=txn.amount;catData.transactionCount++;catData.transactions.push(txn);});
const result=[];
const total=transactions.reduce((sum,txn)=>sum+txn.amount,0);
categoryMap.forEach(catData=>{catData.percentage=total>0?(catData.totalAmount/total)*100:0;result.push(catData);});
return result;
};
self.filterByCategory=function(transactions,category){
if(!transactions||!Array.isArray(transactions))return[];
return transactions.filter(txn=>txn.category===category);
};
self.filterTransactions=function(category){
return[];
};
}]);
})();
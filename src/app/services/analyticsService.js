(function(){
'use strict';
angular.module('creditCardApp').service('analyticsService',['transactionDataService','categoryClassifierFactory','$q',function(transactionDataService,categoryClassifierFactory,$q){
this.getSpendingAnalytics=function(filters){
return transactionDataService.fetchTransactions(filters).then(function(transactions){
const categorized=categoryClassifierFactory.classifyTransactions(transactions);
const monthlyTrends=aggregateMonthly(categorized);
const cardWiseSpend=aggregateByCard(categorized);
const categoryWiseSpend=aggregateByCategory(categorized);
return{
monthlyTrends:monthlyTrends,
cardWiseSpend:cardWiseSpend,
categoryWiseSpend:categoryWiseSpend,
categories:['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous']
};
}).catch(function(error){
console.error('Error computing analytics:',error);
return $q.reject(error);
});
};
function aggregateMonthly(transactions){
const monthMap={};
transactions.forEach(function(t){
const d=new Date(t.date);
const key=d.getFullYear()+'-'+(d.getMonth()+1);
if(!monthMap[key])monthMap[key]={month:key,totalSpend:0};
monthMap[key].totalSpend+=t.amount;
});
return Object.values(monthMap).sort(function(a,b){return a.month.localeCompare(b.month);});
}
function aggregateByCard(transactions){
const cardMap={};
transactions.forEach(function(t){
if(!cardMap[t.cardId])cardMap[t.cardId]={cardId:t.cardId,cardName:t.cardName||'Card '+t.cardId,totalSpend:0};
cardMap[t.cardId].totalSpend+=t.amount;
});
return Object.values(cardMap);
}
function aggregateByCategory(transactions){
const catMap={};
let total=0;
transactions.forEach(function(t){
if(!catMap[t.category])catMap[t.category]={category:t.category,amount:0};
catMap[t.category].amount+=t.amount;
total+=t.amount;
});
const result=Object.values(catMap);
result.forEach(function(c){c.percentage=total>0?(c.amount/total*100).toFixed(2):0;});
return result;
}
}]);
})();
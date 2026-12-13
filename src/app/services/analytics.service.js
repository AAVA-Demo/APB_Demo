(function(){
'use strict';
angular.module('app.services').factory('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=[];
function AnalyticsService(){
return{
aggregateByCategory:function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0};
}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
total+=t.amount;
});
var result=[];
for(var cat in categoryMap){
categoryMap[cat].percentage=total>0?(categoryMap[cat].totalAmount/total*100).toFixed(2):0;
result.push(categoryMap[cat]);
}
return result;
},
aggregateByMonth:function(transactions){
var monthMap={};
transactions.forEach(function(t){
var date=new Date(t.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,transactionCount:0};
}
monthMap[monthKey].totalSpend+=t.amount;
monthMap[monthKey].transactionCount++;
});
var result=[];
for(var m in monthMap){
result.push(monthMap[m]);
}
return result.sort(function(a,b){return a.month.localeCompare(b.month);});
},
filterTransactions:function(transactions,category,cardId){
return transactions.filter(function(t){
var matchCategory=!category||t.category===category;
var matchCard=!cardId||t.cardId===cardId;
return matchCategory&&matchCard;
});
}
};
}
})();
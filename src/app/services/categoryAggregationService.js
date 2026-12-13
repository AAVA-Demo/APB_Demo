(function(){
'use strict';
angular.module('creditCardApp').service('categoryAggregationService',['categoryClassificationService',function(categoryClassificationService){
this.aggregateByCategory=function(transactions){
if(!transactions||transactions.length===0)return[];
const categoryMap={};
const totalSpend=transactions.reduce((sum,t)=>sum+t.amount,0);
transactions.forEach(t=>{
const category=t.category||'Miscellaneous';
if(!categoryMap[category]){
categoryMap[category]={categoryName:category,totalAmount:0,transactionCount:0,percentageOfTotal:0,transactions:[]};
}
categoryMap[category].totalAmount+=t.amount;
categoryMap[category].transactionCount++;
categoryMap[category].transactions.push(t);
});
const result=Object.values(categoryMap).map(cat=>{
cat.percentageOfTotal=totalSpend>0?((cat.totalAmount/totalSpend)*100).toFixed(2):0;
return cat;
});
return result.sort((a,b)=>b.totalAmount-a.totalAmount);
};
}]);
})();
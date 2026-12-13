(function(){
'use strict';
angular.module('creditCardApp').service('categoryService',['$http','$q','API_BASE_URL','authService',function($http,$q,API_BASE_URL,authService){
const self=this;
self.aggregateByCategory=function(transactions){
const categoryMap={};
const total=transactions.reduce((sum,t)=>sum+t.amount,0);
transactions.forEach(t=>{if(!categoryMap[t.category]){categoryMap[t.category]={category:t.category,totalSpend:0,transactionCount:0,percentage:0};}
categoryMap[t.category].totalSpend+=t.amount;categoryMap[t.category].transactionCount++;});
Object.keys(categoryMap).forEach(cat=>{categoryMap[cat].percentage=total>0?(categoryMap[cat].totalSpend/total*100).toFixed(2):0;});
return Object.values(categoryMap);
};
}]);
})();
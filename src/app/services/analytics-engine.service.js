(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsEngineService',[function(){
return{
aggregateByCategory:function(transactions){
const categoryMap={};
let totalSpend=0;
transactions.forEach(t=>{
if(t.status==='Posted'){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0,percentage:0,monthlyTrend:[]};
}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
totalSpend+=t.amount;
}
});
const categoryBreakdown=Object.values(categoryMap);
categoryBreakdown.forEach(c=>{
c.percentage=totalSpend>0?(c.totalAmount/totalSpend*100).toFixed(2):0;
});
const topCategory=categoryBreakdown.reduce((max,c)=>c.totalAmount>max.totalAmount?c:max,{totalAmount:0,category:''});
return{
totalSpend:totalSpend,
categoryBreakdown:categoryBreakdown,
monthlyTrend:[],
topCategory:topCategory.category,
transactionCount:transactions.length
};
}
};
}]);
})();
(function(){
'use strict';
angular.module('cardManagementModule').factory('analyticsFactory',[function(){
return{computeCardAnalytics:function(transactions){
const categoryMap={};
const monthMap={};
transactions.forEach(t=>{const cat=t.category||'Miscellaneous';categoryMap[cat]=(categoryMap[cat]||0)+t.amount;const month=new Date(t.transactionDate).toISOString().slice(0,7);monthMap[month]=(monthMap[month]||0)+t.amount;});
const monthlyTrend=Object.keys(monthMap).sort().map(m=>({month:m,spend:monthMap[m]}));
return{cardId:transactions[0]?transactions[0].cardId:'',monthlySpend:transactions.reduce((sum,t)=>sum+t.amount,0),monthlyTrend,categoryBreakdown:categoryMap};
}};
}]);
})();
(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['AnalyticsService',function(AnalyticsService){
var vm=this;
vm.categoryData=null;
vm.monthlyData=null;
vm.cardData=null;
vm.error=null;
vm.chartOptions={responsive:true,maintainAspectRatio:false};
AnalyticsService.getSpendingAnalytics().then(function(data){
vm.categoryData={
labels:data.categorySpending.map(function(c){return c.category;}),
datasets:[{data:data.categorySpending.map(function(c){return c.amount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#C9CBCF','#8BC34A','#FFC107']}]
};
vm.monthlyData={
labels:data.monthlyTrends.map(function(m){return m.month;}),
datasets:[{label:'Monthly Spend',data:data.monthlyTrends.map(function(m){return m.totalSpend;}),borderColor:'#36A2EB',fill:false}]
};
vm.cardData={
labels:data.cardWiseSpending.map(function(c){return c.cardName;}),
datasets:[{label:'Card Spend',data:data.cardWiseSpending.map(function(c){return c.totalSpend;}),backgroundColor:'#4BC0C0'}]
};
vm.error=null;
}).catch(function(err){
vm.error='Failed to load analytics data.';
});
}]);
})();
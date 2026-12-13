(function(){
'use strict';
angular.module('analyticsModule').controller('SpendingAnalyticsController',['$scope','AnalyticsEngineFactory','$filter',function($scope,AnalyticsEngineFactory,$filter){
var vm=this;
vm.categoryData=[];
vm.monthlyData=[];
vm.categoryDetails=null;
vm.loading=true;
vm.error=null;
vm.categoryLabels=[];
vm.categoryAmounts=[];
vm.monthlyLabels=[];
vm.monthlyAmounts=[];
vm.chartOptions={responsive:true,maintainAspectRatio:true,legend:{display:true,position:'bottom'}};
function loadAnalytics(){
vm.loading=true;
vm.error=null;
AnalyticsEngineFactory.getAnalyticsData().then(function(data){
vm.categoryData=data.categoryData;
vm.monthlyData=data.monthlyData;
vm.categoryLabels=vm.categoryData.map(function(c){return c.category;});
vm.categoryAmounts=vm.categoryData.map(function(c){return c.totalAmount;});
vm.monthlyLabels=vm.monthlyData.map(function(m){return m.month;});
vm.monthlyAmounts=vm.monthlyData.map(function(m){return m.totalAmount;});
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
console.error('Analytics error:',error);
});
}
vm.drillDownCategory=function(point,event){
if(point && point._index!==undefined){
var category=vm.categoryLabels[point._index];
AnalyticsEngineFactory.getCategoryDetails(category).then(function(details){
vm.categoryDetails=details;
}).catch(function(error){
console.error('Drill-down error:',error);
});
}
};
loadAnalytics();
}]);
})();
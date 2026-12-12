(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsDashboardController',['$scope','TrendAnalysisService',function($scope,TrendAnalysisService){
const vm=this;
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.selectedMonths=[];
vm.comparisonMode=false;
function loadTrends(){
TrendAnalysisService.getMonthlyTrends().then(function(data){
vm.trendData=data.trends||[];
vm.loading=false;
},function(err){
vm.error='Failed to load trend data';
vm.loading=false;
});
}
loadTrends();
vm.toggleComparison=function(month){
const idx=vm.selectedMonths.indexOf(month);
if(idx>-1){
vm.selectedMonths.splice(idx,1);
}else{
vm.selectedMonths.push(month);
}
vm.comparisonMode=vm.selectedMonths.length>=2;
};
vm.getComparisonData=function(){
if(!vm.comparisonMode)return[];
return vm.trendData.filter(function(t){
return vm.selectedMonths.indexOf(t.month)>-1;
});
};
}]);
})();
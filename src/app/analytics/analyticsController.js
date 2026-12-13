(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['$scope','analyticsService',function($scope,analyticsService){
const vm=this;
vm.insights=null;
vm.loading=true;
vm.error=null;
vm.chartOptions={responsive:true,maintainAspectRatio:false,animation:{duration:800,easing:'easeInOutQuart'}};
vm.init=function(){
analyticsService.getSpendingInsights().then(function(insights){
vm.insights=insights;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();
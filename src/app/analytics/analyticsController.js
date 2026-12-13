(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['AnalyticsService','$scope',function(AnalyticsService,$scope){
const vm=this;
vm.isLoading=true;
vm.error=null;
vm.analytics=null;
vm.filterParams={months:12};
vm.init=function(){
vm.loadAnalytics();
};
vm.loadAnalytics=function(){
vm.isLoading=true;
AnalyticsService.getSpendingAnalytics(vm.filterParams).then(function(data){
vm.analytics=data;
vm.isLoading=false;
}).catch(function(error){
vm.error='Failed to load analytics';
vm.isLoading=false;
});
};
vm.applyFilter=function(params){
vm.filterParams=params;
vm.loadAnalytics();
};
vm.init();
}]);
})();
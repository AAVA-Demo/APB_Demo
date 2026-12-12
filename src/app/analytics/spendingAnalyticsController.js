(function(){
'use strict';
angular.module('creditCardApp').controller('spendingAnalyticsController',['analyticsService','$scope',function(analyticsService,$scope){
const vm=this;
vm.analytics=null;
vm.filters={cardId:'',startDate:'',endDate:''};
vm.loading=true;
vm.error=null;
vm.loadAnalytics=function(){
vm.loading=true;
analyticsService.getSpendingAnalytics(vm.filters).then(function(analytics){
vm.analytics=analytics;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics.';
vm.loading=false;
});
};
vm.applyFilter=function(){
vm.loadAnalytics();
};
function init(){
vm.loadAnalytics();
}
init();
}]);
})();
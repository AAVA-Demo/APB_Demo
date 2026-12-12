(function(){
'use strict';
angular.module('spendingAnalyticsModule').controller('SpendingAnalyticsController',SpendingAnalyticsController);
SpendingAnalyticsController.$inject=['$scope','AnalyticsService','AuthService'];
function SpendingAnalyticsController($scope,AnalyticsService,AuthService){
const vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.selectedView='category';
vm.loadAnalytics=function(){
vm.loading=true;
const userId=AuthService.getUserId();
AnalyticsService.getSpendingAnalytics(userId,null).then(function(analytics){
vm.analytics=analytics;
vm.loading=false;
},function(error){
vm.error='Failed to load spending analytics';
vm.loading=false;
});
};
vm.setView=function(view){
vm.selectedView=view;
};
vm.loadAnalytics();
}
})();
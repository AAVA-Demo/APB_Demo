(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
const vm=this;
vm.categorySpend=[];
vm.cardWiseSpend=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
AnalyticsService.getSpendingInsights([]).then(function(insights){
vm.categorySpend=insights.categorySpend;
vm.cardWiseSpend=insights.cardWiseSpend;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.retry=function(){
vm.loading=true;
vm.error=null;
vm.init();
};
vm.init();
}]);
})();
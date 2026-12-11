(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['$scope','CardManagementService','CardAnalyticsService',function($scope,CardManagementService,CardAnalyticsService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.filteredCards=[];
vm.filter={status:'All',cardType:'All',sortBy:'monthlySpend'};
vm.init=function(){
const userId='user-001';
CardManagementService.getAllCards(userId).then(function(cards){
vm.cards=CardAnalyticsService.calculateMetrics(cards);
vm.filteredCards=vm.cards;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load credit cards';
vm.loading=false;
});
};
vm.applyFilter=function(){
vm.filteredCards=vm.cards.filter(function(card){
const statusMatch=vm.filter.status==='All'||card.status===vm.filter.status;
const typeMatch=vm.filter.cardType==='All'||card.cardType===vm.filter.cardType;
return statusMatch&&typeMatch;
});
if(vm.filter.sortBy){
vm.filteredCards.sort(function(a,b){
return b[vm.filter.sortBy]-a[vm.filter.sortBy];
});
}
};
vm.init();
}]);
})();
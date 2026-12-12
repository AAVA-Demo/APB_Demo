(function(){
'use strict';
angular.module('portfolioManagement').controller('PortfolioController',['$scope','$routeParams','AuthService','CardRepositoryFactory','CardAnalyticsService',function($scope,$routeParams,AuthService,CardRepositoryFactory,CardAnalyticsService){
const vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardAnalytics=null;
vm.loading=true;
vm.error=null;
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
const userId=AuthService.getUserId();
CardRepositoryFactory.query({userId:userId}).$promise.then(function(cards){
vm.cards=cards.map(function(card){
card.utilizationPercentage=card.creditLimit>0?((card.outstandingAmount||0)/card.creditLimit*100):0;
return card;
});
$scope.cards=vm.cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
};
vm.selectCard=function(cardId){
vm.selectedCard=vm.cards.find(function(c){return c.cardId===cardId;});
if(vm.selectedCard){
CardAnalyticsService.getAnalytics(cardId).then(function(analytics){
vm.cardAnalytics=analytics;
$scope.cardAnalytics=analytics;
}).catch(function(error){
vm.error='Failed to load card analytics.';
});
}
};
if($routeParams.cardId){
vm.selectCard($routeParams.cardId);
}else{
vm.loadCards();
}
}]);
})();
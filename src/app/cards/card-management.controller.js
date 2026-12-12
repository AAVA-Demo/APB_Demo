(function(){
'use strict';
angular.module('multiCardModule').controller('CardManagementController',['$scope','$location','$routeParams','CardManagementService',function($scope,$location,$routeParams,CardManagementService){
var vm=this;
vm.portfolio={};
vm.selectedCard=null;
vm.loading=false;
vm.error=null;
var userId='user123';
vm.loadCards=function(){
vm.loading=true;
vm.error=null;
CardManagementService.getUserCards(userId).then(function(portfolio){
vm.portfolio=portfolio;
vm.loading=false;
if($routeParams.cardId){
vm.selectedCard=vm.portfolio.cards.find(function(c){return c.cardId===$routeParams.cardId});
}
}).catch(function(error){
vm.error='Failed to load card data';
vm.loading=false;
});
};
vm.navigateToCardDetail=function(cardId){
$location.path('/cards/'+cardId);
};
vm.backToList=function(){
$location.path('/cards');
};
vm.loadCards();
}]);
})();
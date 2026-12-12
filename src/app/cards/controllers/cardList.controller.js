(function(){
'use strict';
angular.module('multiCardModule').controller('CardListController',['$scope','CardDataService','CardSelectionFactory','AuthService',function($scope,CardDataService,CardSelectionFactory,AuthService){
var vm=this;
vm.cards=[];
vm.portfolio={};
vm.loading=true;
AuthService.getToken().then(function(token){
return CardDataService.getCardPortfolio();
}).then(function(portfolio){
vm.portfolio=portfolio;
vm.cards=portfolio.cards||[];
vm.loading=false;
$scope.$apply();
}).catch(function(error){
console.error('Error loading cards:',error);
vm.loading=false;
});
vm.selectCard=function(cardId){
CardSelectionFactory.setSelectedCard(cardId);
window.location.href='#/cards/'+cardId;
};
}]);
})();
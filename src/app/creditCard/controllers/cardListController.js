(function(){
'use strict';
angular.module('creditCardModule').controller('CardListController',['$scope','CardDetailsFactory','CardFilterService','AuthService',function($scope,CardDetailsFactory,CardFilterService,AuthService){
var vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.init=function(){
var userId=AuthService.getUserId();
CardDetailsFactory.getCards(userId).then(function(cards){
vm.cards=cards;
vm.applyFilters();
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again later.';
vm.loading=false;
});
};
vm.applyFilters=function(){
vm.filteredCards=CardFilterService.applyFilters(vm.cards);
};
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.clearSelection=function(){
vm.selectedCard=null;
};
vm.init();
}]);
})();
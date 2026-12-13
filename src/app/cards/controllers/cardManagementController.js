(function(){
'use strict';
angular.module('cardsModule').controller('cardManagementController',['$scope','$stateParams','creditCardService','userService','cardComparisonService',function($scope,$stateParams,creditCardService,userService,cardComparisonService){
var vm=this;
vm.cards=[];
vm.filteredCards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
vm.filterCriteria={cardType:'',status:'',sortBy:'',sortOrder:'desc'};
function init(){
if($stateParams.cardId){
loadCardDetail($stateParams.cardId);
}else{
loadAllCards();
}
}
function loadAllCards(){
vm.loading=true;
userService.getCurrentUser().then(function(user){
return creditCardService.fetchAllCards(user.userId);
}).then(function(cards){
vm.cards=cards;
vm.filteredCards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load cards';
vm.loading=false;
$scope.$apply();
});
}
function loadCardDetail(cardId){
vm.loading=true;
creditCardService.getCardById(cardId).then(function(card){
vm.selectedCard=card;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Card not found';
vm.loading=false;
$scope.$apply();
});
}
vm.applyFilter=function(){
vm.filteredCards=cardComparisonService.compareAndFilter(vm.cards,vm.filterCriteria);
};
vm.selectCard=function(card){
vm.selectedCard=card;
};
init();
}]);
})();
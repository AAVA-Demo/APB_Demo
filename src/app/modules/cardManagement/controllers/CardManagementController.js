(function(){
'use strict';
angular.module('creditCardApp')
.controller('CardManagementController',['$scope','CardDetailsService','CardSelectionService',function($scope,CardDetailsService,CardSelectionService){
var vm=this;
vm.cards=[];
vm.selectedCardId=null;
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
CardDetailsService.getUserCards().then(function(data){
vm.cards=data.cards||[];
vm.loading=false;
vm.error=null;
},function(err){
vm.error='Failed to load cards';
vm.loading=false;
});
}
vm.selectCard=function(cardId){
CardSelectionService.selectCard(cardId);
vm.selectedCardId=cardId;
vm.cards.forEach(function(card){
card.isSelected=(card.cardId===cardId);
});
};
vm.isCardSelected=function(cardId){
return vm.selectedCardId===cardId;
};
loadCards();
$scope.$on('cardSelected',function(event,cardId){
vm.selectedCardId=cardId;
});
}]);
})();
(function(){
'use strict';
angular.module('multiCardModule').controller('CardListController',CardListController);
CardListController.$inject=['CardManagementService','$scope','$location'];
function CardListController(CardManagementService,$scope,$location){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCards=[];
vm.loadCards=function(){
vm.loading=true;
CardManagementService.getAllCards().then(function(data){
vm.cards=data;
vm.loading=false;
},function(error){
vm.error='Failed to load cards.';
vm.loading=false;
});
};
vm.viewCardDetail=function(cardId){
$location.path('/cards/'+cardId);
};
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.indexOf(card.cardId);
if(idx>-1){vm.selectedCards.splice(idx,1);}else{vm.selectedCards.push(card.cardId);}
};
vm.compareCards=function(){
if(vm.selectedCards.length>1){
$location.path('/cards/compare').search({ids:vm.selectedCards.join(',')});
}
};
vm.loadCards();
}
})();
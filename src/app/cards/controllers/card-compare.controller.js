(function(){
'use strict';
angular.module('cardMonitoringModule').controller('CardCompareController',CardCompareController);
CardCompareController.$inject=['CardService','$scope','$location'];
function CardCompareController(CardService,$scope,$location){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
var ids=$location.search().ids;
if(!ids){
vm.error='No cards selected for comparison.';
vm.loading=false;
return;
}
var cardIds=ids.split(',');
vm.loadCards=function(){
vm.loading=true;
var promises=cardIds.map(function(id){return CardService.getCardById(id);});
Promise.all(promises).then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load cards for comparison.';
vm.loading=false;
$scope.$apply();
});
};
vm.loadCards();
}
})();
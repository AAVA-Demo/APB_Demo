(function(){
'use strict';
angular.module('creditCardModule').controller('CardPortfolioController',['$scope','CardManagementService',function($scope,CardManagementService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
function init(){
CardManagementService.loadAllCards().then(function(cards){
vm.cards=cards;
if(cards&&cards.length>0){
vm.selectedCard=cards[0];
}
vm.loading=false;
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
};
init();
}]);
})();
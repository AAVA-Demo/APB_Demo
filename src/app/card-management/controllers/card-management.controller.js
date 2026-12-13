(function(){
'use strict';
angular.module('cardManagementModule')
.controller('CardManagementController',['$scope','CardService','AuthFactory','$timeout','$location',function($scope,CardService,AuthFactory,$timeout,$location){
var vm=this;
vm.loading=true;
vm.cards=[];
vm.selectedCards=[];
vm.comparisonData=null;
vm.init=function(){
AuthFactory.getSession().then(function(session){
return CardService.getAllCards(session.userId);
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
}).catch(function(error){
vm.loading=false;
});
};
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.indexOf(card.cardId);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card.cardId);
}
};
vm.compareSelected=function(){
if(vm.selectedCards.length<2){
alert('Please select at least 2 cards to compare.');
return;
}
CardService.compareCards(vm.selectedCards).then(function(data){
vm.comparisonData=data;
$location.path('/card-comparison');
});
};
vm.refreshCards=function(){
vm.loading=true;
vm.init();
};
vm.init();
}]);
})();
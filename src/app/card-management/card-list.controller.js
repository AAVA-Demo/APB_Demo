(function(){
'use strict';
angular.module('creditCard.management').controller('CardListController',['CardDataService','CardComparisonService','AuthFactory','$scope',function(CardDataService,CardComparisonService,AuthFactory,$scope){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.comparison=null;
vm.loading=true;
vm.error=null;
var userId=AuthFactory.getUserId();
CardDataService.fetchUserCards(userId).then(function(data){
vm.cards=data;
vm.loading=false;
},function(err){
vm.error='Failed to load credit cards';
vm.loading=false;
});
vm.toggleSelection=function(card){
var idx=vm.selectedCards.indexOf(card);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card);
}
};
vm.compareCards=function(){
if(vm.selectedCards.length>0){
vm.comparison=CardComparisonService.compare(vm.selectedCards);
}else{
vm.comparison=null;
}
};
}]);
})();
(function(){
'use strict';
angular.module('cardManagement').directive('cardSelector',[function(){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
templateUrl:'src/app/cardManagement/views/cardSelector.html',
link:function(scope,element,attrs){
scope.selectCard=function(card){
scope.onSelect({cardId:card.cardId});
};
}
};
}]);
})();
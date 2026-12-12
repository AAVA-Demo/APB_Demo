(function(){
'use strict';
angular.module('cardManagement').directive('cardList',cardList);
function cardList(){
return{restrict:'E',scope:{cards:'=',onSelect:'&'},templateUrl:'src/app/modules/card-management/views/card-list-directive.html',link:function(scope,element,attrs){
scope.selectCard=function(cardId){
scope.onSelect({cardId:cardId});
};
}};
}
})();
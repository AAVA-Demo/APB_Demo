(function(){
'use strict';
angular.module('creditCard.cardManagement').directive('cardList',[function(){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
templateUrl:'src/app/card-management/views/card-list.html'
};
}]);
})();
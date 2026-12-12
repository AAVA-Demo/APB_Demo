(function(){
'use strict';
angular.module('creditCard.management').directive('cardList',cardList);
function cardList(){
return{
restrict:'E',
scope:{cards:'=',analytics:'='},
templateUrl:'src/app/card-management/card-list-template.html'
};
}
})();
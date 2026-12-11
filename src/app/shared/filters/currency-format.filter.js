(function(){
'use strict';
angular.module('creditCardApp').filter('currencyFormat',currencyFormat);
function currencyFormat(){
return function(input,symbol){
if(isNaN(input)||input===null||input===undefined)return input;
var formatted=input.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
return(symbol||'$')+formatted;
};
}
})();
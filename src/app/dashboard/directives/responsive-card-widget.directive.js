(function(){
'use strict';
angular.module('creditCardApp').directive('responsiveCardWidget',[responsiveCardWidget]);
function responsiveCardWidget(){
return{
restrict:'E',
scope:{label:'@',value:'@',icon:'@'},
template:'<div class="kpi-card"><div class="text-center"><span class="glyphicon {{icon}}" style="font-size:24px;color:#3498db;"></span></div><div class="kpi-value text-center">{{value}}</div><div class="kpi-label text-center">{{label}}</div></div>'
};
}
})();
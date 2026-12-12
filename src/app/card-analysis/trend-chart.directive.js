(function(){
'use strict';
angular.module('creditCardApp').directive('trendChart',[function(){
return{
restrict:'E',
scope:{
data:'<'
},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(d){return d.month;});
var values=newData.map(function(d){return d.amount;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:values,
borderColor:'#36A2EB',
fill:false
}]
},
options:{
responsive:true,
maintainAspectRatio:false
}
});
}
});
}
};
}]);
})();
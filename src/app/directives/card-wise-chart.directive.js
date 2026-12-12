(function(){
'use strict';
angular.module('creditCardApp').directive('cardWiseChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="cardWiseCanvas"></canvas>',
link:function(scope,element){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(d){return d.cardName;});
var values=newData.map(function(d){return d.totalSpend;});
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Card-wise Spend',data:values,backgroundColor:'rgba(54,162,235,0.6)',borderColor:'rgba(54,162,235,1)',borderWidth:1}]},options:{responsive:true,maintainAspectRatio:true,scales:{y:{beginAtZero:true}}}});
}
});
}
};
}]);
})();
(function(){
'use strict';
angular.module('app.analytics').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{
data:'='
},
template:'<canvas id="categoryChart"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData && newData.length>0){
var labels=newData.map(function(item){return item.category;});
var amounts=newData.map(function(item){return item.amount;});
var colors=['#e74c3c','#3498db','#2ecc71','#f39c12','#9b59b6','#1abc9c','#e67e22','#34495e','#95a5a6'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:amounts,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
plugins:{
legend:{position:'right'},
tooltip:{
callbacks:{
label:function(context){
var label=context.label||'';
var value=context.parsed||0;
var total=context.dataset.data.reduce(function(a,b){return a+b;},0);
var percentage=((value/total)*100).toFixed(1);
return label+': ₹'+value.toLocaleString()+' ('+percentage+'%)';
}
}
}
}
}
});
}
});
}
};
}]);
})();

function clickGameBlock(image) {
	var block = image.parentElement;
	var links = null;

	for (var i = 0; i < block.children.length; i++) {
		if (block.children[i].tagName === "P") {
			links = block.children[i];
			break;
		}
	}

	if (links === null) {
		return;
	}

	var link_target = "";

	for (var i = 0; i < links.children.length; i++) {
		if (links.children[i].tagName === "A") {
			link_target = links.children[i].href;
			break;
		}
	}

	if (link_target.length <= 0) {
		return;
	}

	window.location = link_target;
}

